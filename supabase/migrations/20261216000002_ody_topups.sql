-- Ody message packs: Pro members buy extra Ody messages, used after the daily limit.
--
-- A pack is a plan of kind 'topup' with ai_messages and duration_days = 0, so the existing
-- checkout, manual payment, HitPay confirmation, admin approval and refund functions work
-- unchanged: they grant 0 Pro days. A trigger on payments adds the messages to the buyer's
-- balance when the payment becomes approved, and takes unused ones back on a full refund.
-- Credits are spent only after the daily quota (ai_take_v2), only while the account is Pro
-- (the Worker checks Pro before taking), and expire 180 days after the latest purchase.

-- ---------------------------------------------------------------------------
-- Plans: the 'topup' kind
-- ---------------------------------------------------------------------------
alter table public.plans drop constraint if exists plans_kind_check;
alter table public.plans add constraint plans_kind_check check (kind in ('free', 'paid', 'custom', 'topup'));

alter table public.plans add column if not exists ai_messages int check (ai_messages between 1 and 100000);

-- Packs grant 0 days of Pro.
alter table public.plans drop constraint if exists plans_duration_days_check;
alter table public.plans add constraint plans_duration_days_check check (duration_days between 0 and 3650);
alter table public.plans drop constraint if exists plans_paid_days_check;
alter table public.plans add constraint plans_paid_days_check check (kind <> 'paid' or duration_days >= 1);
alter table public.plans drop constraint if exists plans_topup_check;
alter table public.plans add constraint plans_topup_check
  check (kind <> 'topup' or (price_php is not null and ai_messages is not null and duration_days = 0));

-- Launch prices (change them in Admin > Billing). compare_php = the same messages at the 50-pack rate.
insert into public.plans (id, name, kind, price_php, compare_php, duration_days, ai_messages, period_label, tagline, features, highlight, active, sort)
values
  ('ody-50',  '50 Ody messages',  'topup', 29,  null, 0, 50,  'one-time', 'For a heavy review day.',        '{}', false, true, 100),
  ('ody-150', '150 Ody messages', 'topup', 69,  87,   0, 150, 'one-time', 'Most popular.',                  '{}', true,  true, 101),
  ('ody-500', '500 Ody messages', 'topup', 179, 290,  0, 500, 'one-time', 'Best value for review season.',  '{}', false, true, 102)
on conflict (id) do nothing;

-- ---------------------------------------------------------------------------
-- Payments: what a pack granted
-- ---------------------------------------------------------------------------
alter table public.payments add column if not exists messages_granted int check (messages_granted between 1 and 100000);

-- ---------------------------------------------------------------------------
-- Balances (secret key only)
-- ---------------------------------------------------------------------------
create table if not exists public.ai_credits (
  user_id     uuid primary key references auth.users(id) on delete cascade,
  balance     int not null default 0 check (balance >= 0),
  expires_at  timestamptz,
  updated_at  timestamptz not null default now()
);
alter table public.ai_credits enable row level security;
-- No policies: only the Worker's secret key reads and writes balances.
revoke all on table public.ai_credits from anon, authenticated;
grant all on table public.ai_credits to service_role;

/**
 * Grants a pack's messages when its payment becomes approved (HitPay, admin approval or any
 * future path), once per payment, and takes unused messages back when it is fully refunded.
 */
create or replace function public.payments_ai_topup()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  msgs int;
begin
  if new.user_id is null then return new; end if;
  select ai_messages into msgs from public.plans where id = new.plan_id and kind = 'topup';
  if msgs is null then return new; end if;

  if new.status = 'approved' and new.messages_granted is null
     and (tg_op = 'INSERT' or old.status is distinct from 'approved') then
    new.messages_granted := msgs;
    insert into public.ai_credits (user_id, balance, expires_at, updated_at)
      values (new.user_id, msgs, now() + interval '180 days', now())
    on conflict (user_id) do update set
      -- An expired balance is gone; a new pack starts from it.
      balance = case when public.ai_credits.expires_at is null or public.ai_credits.expires_at <= now()
                     then excluded.balance else public.ai_credits.balance + excluded.balance end,
      expires_at = excluded.expires_at,
      updated_at = now();
  elsif tg_op = 'UPDATE' and new.status = 'refunded' and old.status is distinct from 'refunded'
     and coalesce(new.messages_granted, 0) > 0 then
    update public.ai_credits
      set balance = greatest(0, balance - new.messages_granted), updated_at = now()
      where user_id = new.user_id;
  end if;
  return new;
end;
$$;

drop trigger if exists payments_ai_topup on public.payments;
create trigger payments_ai_topup before insert or update of status on public.payments
  for each row execute function public.payments_ai_topup();

-- ---------------------------------------------------------------------------
-- Quotes: packs are for Pro members, without promo codes
-- (same as the promo_codes version, plus the 'topup' branch)
-- ---------------------------------------------------------------------------
create or replace function public.quote_plan(p_plan text, p_code text default null)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  pl public.plans;
  pc public.promo_codes;
  v_code text := upper(trim(coalesce(p_code, '')));
  used int;
  mine int;
  discount int;
begin
  select * into pl from public.plans where id = p_plan and active and kind in ('paid', 'topup');
  if pl.id is null or pl.price_php is null then
    return jsonb_build_object('ok', false, 'error', 'Pick a plan.');
  end if;

  if pl.kind = 'topup' then
    if v_code <> '' then
      return jsonb_build_object('ok', false, 'error', 'Promo codes don’t apply to Ody message packs.');
    end if;
    if not exists (
      select 1 from public.profiles
      where id = auth.uid() and (pro_until > now() or role = 'admin') and not coalesce(suspended, false)
    ) then
      return jsonb_build_object('ok', false, 'error', 'Ody message packs are for Pro members. Get Pro first.');
    end if;
    return jsonb_build_object('ok', true, 'planId', pl.id, 'originalPhp', pl.price_php, 'discountPhp', 0, 'finalPhp', pl.price_php);
  end if;

  if v_code = '' then
    return jsonb_build_object('ok', true, 'planId', pl.id, 'originalPhp', pl.price_php, 'discountPhp', 0, 'finalPhp', pl.price_php);
  end if;

  select * into pc from public.promo_codes where promo_codes.code = v_code;
  if pc.id is null or not pc.active then
    return jsonb_build_object('ok', false, 'error', 'That promo code isn’t valid.');
  end if;
  if pc.starts_at is not null and now() < pc.starts_at then
    return jsonb_build_object('ok', false, 'error', 'That promo code isn’t active yet.');
  end if;
  if pc.ends_at is not null and now() >= pc.ends_at then
    return jsonb_build_object('ok', false, 'error', 'That promo code has expired.');
  end if;
  if pc.plan_ids is not null and not (pl.id = any (pc.plan_ids)) then
    return jsonb_build_object('ok', false, 'error', 'That promo code doesn’t work on this plan.');
  end if;

  select count(*) into used from public.payments where promo_code_id = pc.id and status in ('pending', 'approved');
  if pc.max_uses is not null and used >= pc.max_uses then
    return jsonb_build_object('ok', false, 'error', 'That promo code has been used up.');
  end if;
  select count(*) into mine from public.payments
    where promo_code_id = pc.id and user_id = auth.uid() and status in ('pending', 'approved');
  if mine >= pc.per_user_limit then
    return jsonb_build_object('ok', false, 'error', 'You’ve already used this promo code.');
  end if;

  discount := case when pc.kind = 'percent' then round(pl.price_php * pc.value / 100.0)::int else pc.value end;
  discount := least(discount, pl.price_php);
  return jsonb_build_object(
    'ok', true, 'planId', pl.id, 'originalPhp', pl.price_php, 'discountPhp', discount,
    'finalPhp', pl.price_php - discount, 'code', pc.code, 'kind', pc.kind, 'value', pc.value, 'promoId', pc.id
  );
end;
$$;

-- ---------------------------------------------------------------------------
-- Quotas: the daily limit first, then purchased messages
-- ---------------------------------------------------------------------------

/** A user's purchased messages left, or 0 when expired. */
create or replace function public.ai_credits_left(p_user uuid)
returns int
language sql stable security definer set search_path = public as $$
  select coalesce((select balance from public.ai_credits where user_id = p_user and expires_at > now()), 0);
$$;

/**
 * Takes one Ody message. Uses the daily quota first; past it, one purchased message.
 * Returns { status: 'ok' | 'limit' | 'busy', used, credit (a purchased message was spent), credits (left) }.
 */
create or replace function public.ai_take_v2(p_user uuid, p_limit integer, p_global_limit integer)
returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_day date := public.ai_today();
  v_total bigint;
  v_used integer;
  v_left integer;
begin
  if p_global_limit > 0 then
    select coalesce(sum(count), 0) into v_total from public.ai_usage where day = v_day;
    if v_total >= p_global_limit then return jsonb_build_object('status', 'busy'); end if;
  end if;

  insert into public.ai_usage (user_id, day, count) values (p_user, v_day, 1)
  on conflict (user_id, day) do update set count = public.ai_usage.count + 1
    where public.ai_usage.count < p_limit
  returning count into v_used;

  if v_used is not null then
    return jsonb_build_object('status', 'ok', 'used', v_used, 'credit', false, 'credits', public.ai_credits_left(p_user));
  end if;

  -- Daily quota used up: spend a purchased message, if any are left and not expired.
  update public.ai_credits set balance = balance - 1, updated_at = now()
    where user_id = p_user and balance > 0 and expires_at > now()
    returning balance into v_left;
  if v_left is null then
    return jsonb_build_object('status', 'limit', 'used', p_limit, 'credit', false, 'credits', 0);
  end if;
  -- Still counted in today's usage (and the app-wide cap).
  update public.ai_usage set count = count + 1 where user_id = p_user and day = v_day returning count into v_used;
  return jsonb_build_object('status', 'ok', 'used', v_used, 'credit', true, 'credits', v_left);
end;
$$;

/** Records tokens, or gives the message back on a failed answer (to the pack when it came from one). */
create or replace function public.ai_finish_v2(p_user uuid, p_input integer, p_output integer, p_refund boolean, p_credit boolean)
returns void
language plpgsql security definer set search_path = public as $$
begin
  update public.ai_usage
     set input_tokens  = input_tokens + greatest(p_input, 0),
         output_tokens = output_tokens + greatest(p_output, 0),
         count         = case when p_refund then greatest(count - 1, 0) else count end
   where user_id = p_user and day = public.ai_today();
  if p_refund and p_credit then
    update public.ai_credits set balance = balance + 1, updated_at = now() where user_id = p_user;
  end if;
end;
$$;

/** Today's usage and the purchased balance, for the usage menu. */
create or replace function public.ai_status_v2(p_user uuid)
returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'used', coalesce((select count from public.ai_usage where user_id = p_user and day = public.ai_today()), 0),
    'credits', public.ai_credits_left(p_user),
    'creditsExpireAt', (select expires_at from public.ai_credits where user_id = p_user and balance > 0 and expires_at > now())
  );
$$;

revoke all on function public.payments_ai_topup() from public, anon, authenticated;
revoke all on function public.ai_credits_left(uuid) from public, anon, authenticated;
revoke all on function public.ai_take_v2(uuid, integer, integer) from public, anon, authenticated;
revoke all on function public.ai_finish_v2(uuid, integer, integer, boolean, boolean) from public, anon, authenticated;
revoke all on function public.ai_status_v2(uuid) from public, anon, authenticated;
grant execute on function public.ai_credits_left(uuid) to service_role;
grant execute on function public.ai_take_v2(uuid, integer, integer) to service_role;
grant execute on function public.ai_finish_v2(uuid, integer, integer, boolean, boolean) to service_role;
grant execute on function public.ai_status_v2(uuid) to service_role;
