-- CEEPA daily rewards: a 30-day check-in calendar (Day 30 = 30 days of Pro) and one free
-- coin spin per day. Run after 20261210000000_hitpay.sql.
--
-- The server decides everything here (day, streak, reset, spin result, Pro grant) so a
-- changed phone clock can't farm Pro. Days roll over at midnight Philippine time.
--
-- Calendar: 5 coins a day; Day 7 = 25, Day 14 = 50, Day 21 = 75; Day 30 = 30 days of Pro.
-- A missed day resets to Day 1; after Day 30 the next claim starts again at Day 1.
-- Wheel (per mille, must match src/shared/rewards.ts WHEEL):
--   c1 300 · c5 250 · c10 200 · c20 120 · again 70 · c50 55 · c100 5

create table if not exists public.daily_rewards (
  user_id      uuid primary key references auth.users (id) on delete cascade,
  checkin_day  int not null default 0 check (checkin_day between 0 and 30),
  last_checkin date,
  last_spin    date,
  -- spins still available on last_spin's date (Spin Again adds one back)
  spins_left   int not null default 0 check (spins_left >= 0),
  updated_at   timestamptz not null default now()
);
alter table public.daily_rewards enable row level security;
drop policy if exists "daily_rewards: read own" on public.daily_rewards;
create policy "daily_rewards: read own" on public.daily_rewards for select using (user_id = auth.uid());

create table if not exists public.reward_log (
  id         bigserial primary key,
  user_id    uuid not null references auth.users (id) on delete cascade,
  kind       text not null check (kind in ('checkin', 'spin')),
  detail     text not null,          -- calendar day number, or wheel slice id
  coins      int not null default 0,
  pro_days   int not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists reward_log_user_idx on public.reward_log (user_id, created_at desc);
alter table public.reward_log enable row level security;
drop policy if exists "reward_log: read own" on public.reward_log;
create policy "reward_log: read own" on public.reward_log for select using (user_id = auth.uid());

/** Today's date in the Philippines. */
create or replace function public._manila_today()
returns date
language sql
stable
set search_path = ''
as $$ select (now() at time zone 'Asia/Manila')::date $$;

/** The calendar day the caller would claim (or did claim) today, from their row. */
create or replace function public._checkin_next_day(r public.daily_rewards, today date)
returns int
language sql
immutable
set search_path = ''
as $$
  select case
    when r.last_checkin = today then r.checkin_day
    when r.last_checkin = today - 1 and r.checkin_day between 1 and 29 then r.checkin_day + 1
    else 1
  end
$$;

create or replace function public._rewards_json(r public.daily_rewards, today date)
returns jsonb
language sql
stable
set search_path = ''
as $$
  select jsonb_build_object(
    'today', today,
    'day', public._checkin_next_day(r, today),
    'claimedToday', coalesce(r.last_checkin = today, false),
    -- they had a streak going and lost it by skipping a day
    'missed', coalesce(r.last_checkin < today - 1 and r.checkin_day between 1 and 29, false),
    'spinsLeft', case when r.last_spin is distinct from today then 1 else r.spins_left end,
    'proUntil', (select pro_until from public.profiles where id = auth.uid())
  )
$$;

create or replace function public.daily_rewards_status()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  r public.daily_rewards;
begin
  if auth.uid() is null then return null; end if;
  select * into r from public.daily_rewards where user_id = auth.uid();
  if r.user_id is null then r.user_id := auth.uid(); r.checkin_day := 0; r.spins_left := 0; end if;
  return public._rewards_json(r, public._manila_today());
end;
$$;

create or replace function public.claim_daily_checkin()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  today date := public._manila_today();
  r public.daily_rewards;
  d int;
  c int;
  pd int := 0;
  log_id bigint;
begin
  if auth.uid() is null then return null; end if;
  insert into public.daily_rewards (user_id) values (auth.uid()) on conflict (user_id) do nothing;
  select * into r from public.daily_rewards where user_id = auth.uid() for update;

  if r.last_checkin = today then
    return public._rewards_json(r, today) || jsonb_build_object('claimed', false, 'coins', 0, 'proDays', 0, 'logId', null);
  end if;

  d := public._checkin_next_day(r, today);
  c := case d when 7 then 25 when 14 then 50 when 21 then 75 when 30 then 0 else 5 end;
  if d = 30 then
    pd := 30;
    update public.profiles
      set pro_until = greatest(coalesce(pro_until, now()), now()) + make_interval(days => pd)
      where id = auth.uid();
  end if;

  update public.daily_rewards
    set checkin_day = d, last_checkin = today, updated_at = now()
    where user_id = auth.uid()
    returning * into r;
  insert into public.reward_log (user_id, kind, detail, coins, pro_days)
    values (auth.uid(), 'checkin', d::text, c, pd)
    returning id into log_id;

  return public._rewards_json(r, today) || jsonb_build_object('claimed', true, 'coins', c, 'proDays', pd, 'logId', log_id::text);
end;
$$;

create or replace function public.spin_daily_wheel()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  today date := public._manila_today();
  r public.daily_rewards;
  avail int;
  roll int;
  slice text;
  c int;
  log_id bigint;
begin
  if auth.uid() is null then return null; end if;
  insert into public.daily_rewards (user_id) values (auth.uid()) on conflict (user_id) do nothing;
  select * into r from public.daily_rewards where user_id = auth.uid() for update;

  avail := case when r.last_spin is distinct from today then 1 else r.spins_left end;
  if avail <= 0 then
    return public._rewards_json(r, today) || jsonb_build_object('spun', false, 'slice', null, 'coins', 0, 'logId', null);
  end if;

  roll := floor(random() * 1000)::int;  -- 0..999
  slice := case
    when roll < 300 then 'c1'
    when roll < 550 then 'c5'
    when roll < 750 then 'c10'
    when roll < 870 then 'c20'
    when roll < 940 then 'again'
    when roll < 995 then 'c50'
    else 'c100'
  end;
  c := case slice when 'c1' then 1 when 'c5' then 5 when 'c10' then 10 when 'c20' then 20
                  when 'c50' then 50 when 'c100' then 100 else 0 end;

  update public.daily_rewards
    set last_spin = today,
        spins_left = case when slice = 'again' then avail else avail - 1 end,
        updated_at = now()
    where user_id = auth.uid()
    returning * into r;
  insert into public.reward_log (user_id, kind, detail, coins)
    values (auth.uid(), 'spin', slice, c)
    returning id into log_id;

  return public._rewards_json(r, today) || jsonb_build_object('spun', true, 'slice', slice, 'coins', c, 'logId', log_id::text);
end;
$$;

revoke execute on function public._manila_today(), public._checkin_next_day(public.daily_rewards, date),
  public._rewards_json(public.daily_rewards, date) from public, anon, authenticated;
grant execute on function public.daily_rewards_status(), public.claim_daily_checkin(), public.spin_daily_wheel() to authenticated;
