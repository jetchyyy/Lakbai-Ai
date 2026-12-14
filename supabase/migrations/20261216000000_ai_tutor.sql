-- Ask Ody (AI study partner): usage counts, quotas and the on/off switch.
--
-- Only the Worker's secret key touches these. Users can't read or change their counts,
-- and the counting happens in one statement so two quick taps can't both slip under the limit.

-- On/off switch (Admin > Feature flags). Starts off: turn it on after setting ANTHROPIC_API_KEY.
insert into public.app_flags (key, enabled) values ('ai_tutor', false) on conflict (key) do nothing;

create table if not exists public.ai_usage (
  user_id        uuid not null references auth.users(id) on delete cascade,
  day            date not null,
  count          integer not null default 0 check (count >= 0),
  input_tokens   bigint not null default 0,
  output_tokens  bigint not null default 0,
  primary key (user_id, day)
);
create index if not exists ai_usage_day on public.ai_usage (day);

alter table public.ai_usage enable row level security;
-- No policies: nobody but the secret key reads or writes it.
revoke all on table public.ai_usage from anon, authenticated;
grant all on table public.ai_usage to service_role;

-- Today's date in the Philippines (quotas reset at midnight Manila time).
create or replace function public.ai_today() returns date
language sql stable set search_path = public as $$
  select (now() at time zone 'Asia/Manila')::date;
$$;

/**
 * Takes one Ask Ody answer from the user's daily quota.
 * Returns the new count for today, -1 when the user is at their limit,
 * or -2 when the whole app has reached p_global_limit for today (0 = no app cap).
 */
create or replace function public.ai_take(p_user uuid, p_limit integer, p_global_limit integer)
returns integer
language plpgsql security definer set search_path = public as $$
declare
  v_day date := public.ai_today();
  v_total bigint;
  v_used integer;
begin
  if p_global_limit > 0 then
    select coalesce(sum(count), 0) into v_total from public.ai_usage where day = v_day;
    if v_total >= p_global_limit then return -2; end if;
  end if;

  insert into public.ai_usage (user_id, day, count) values (p_user, v_day, 1)
  on conflict (user_id, day) do update set count = public.ai_usage.count + 1
    where public.ai_usage.count < p_limit
  returning count into v_used;

  if v_used is null then return -1; end if;
  return v_used;
end;
$$;

/** Records tokens for an answer, or gives the quota back when the answer failed (p_refund). */
create or replace function public.ai_finish(p_user uuid, p_input integer, p_output integer, p_refund boolean)
returns void
language sql security definer set search_path = public as $$
  update public.ai_usage
     set input_tokens  = input_tokens + greatest(p_input, 0),
         output_tokens = output_tokens + greatest(p_output, 0),
         count         = case when p_refund then greatest(count - 1, 0) else count end
   where user_id = p_user and day = public.ai_today();
$$;

/** Today's count for one user (for the "x of 30 left" label). */
create or replace function public.ai_used_today(p_user uuid)
returns integer
language sql stable security definer set search_path = public as $$
  select coalesce((select count from public.ai_usage where user_id = p_user and day = public.ai_today()), 0);
$$;

revoke all on function public.ai_take(uuid, integer, integer) from public, anon, authenticated;
revoke all on function public.ai_finish(uuid, integer, integer, boolean) from public, anon, authenticated;
revoke all on function public.ai_used_today(uuid) from public, anon, authenticated;
revoke all on function public.ai_today() from public, anon, authenticated;
grant execute on function public.ai_take(uuid, integer, integer) to service_role;
grant execute on function public.ai_finish(uuid, integer, integer, boolean) to service_role;
grant execute on function public.ai_used_today(uuid) to service_role;
grant execute on function public.ai_today() to service_role;
