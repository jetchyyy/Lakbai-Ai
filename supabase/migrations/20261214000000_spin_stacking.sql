-- Lucky spin stacking: an unused daily spin is saved for later instead of expiring.
-- Run after 20261213000000_daily_rewards.sql. No table changes.
--
-- daily_rewards.spins_left now means "spins banked as of last_spin". Each Manila day
-- since last_spin adds one, capped at 7. Someone who never spun has 1.
-- Old rows read the same way: a spin taken today keeps today's count, and every
-- day since the last spin adds one.

create or replace function public._spins_available(r public.daily_rewards, today date)
returns int
language sql
immutable
set search_path = ''
as $$
  select case
    when r.last_spin is null then 1
    else least(7, greatest(coalesce(r.spins_left, 0) + (today - r.last_spin), 0))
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
    'spinsLeft', public._spins_available(r, today),
    'proUntil', (select pro_until from public.profiles where id = auth.uid())
  )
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

  avail := public._spins_available(r, today);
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

  -- Re-base the bank on today: what's left after this spin (Spin Again gives it back).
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

revoke execute on function public._spins_available(public.daily_rewards, date) from public, anon, authenticated;
grant execute on function public.spin_daily_wheel() to authenticated;
