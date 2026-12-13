-- Login / sign-up / reset emails: an app-wide daily cap (so the Resend quota never runs out)
-- and a refund when a send fails (so a Resend outage doesn't lock people out for 30 s).
-- Keeps the per-address limits from 20261207000002 (1 per 30 s, 10 a day).
-- Run after 20261213000000_daily_rewards.sql.

create table if not exists public.email_daily (
  day   date primary key,
  sends int not null default 0
);
alter table public.email_daily enable row level security;
revoke all on table public.email_daily from anon, authenticated;
grant all on table public.email_daily to service_role;

/**
 * Counts one account email. Returns 'ok', 'address' (this address had one too recently or
 * too many today) or 'busy' (the app-wide daily cap is reached). p_daily_cap <= 0 means no cap.
 */
create or replace function public.claim_auth_email(p_email text, p_daily_cap int)
returns text
language plpgsql
security definer
set search_path = ''
as $$
begin
  delete from public.email_sends where window_start < now() - interval '1 day';
  delete from public.email_daily where day < current_date - 7;

  insert into public.email_sends as s (email) values (lower(p_email))
  on conflict (email) do update set sends = s.sends + 1, sent_at = now()
    where s.sends < 10 and s.sent_at < now() - interval '30 seconds';
  if not found then return 'address'; end if;

  if p_daily_cap > 0 then
    insert into public.email_daily as d (day, sends) values (current_date, 1)
    on conflict (day) do update set sends = d.sends + 1 where d.sends < p_daily_cap;
    if not found then
      perform public.release_auth_email(p_email, false, true);
      return 'busy';
    end if;
  end if;
  return 'ok';
end;
$$;

/**
 * Gives back a claim whose email wasn't sent: the address part (so they can retry right
 * away) and/or the app-wide daily part (so unsent emails never use up the cap).
 */
create or replace function public.release_auth_email(p_email text, p_daily boolean default true, p_address boolean default true)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if p_address then
    update public.email_sends
      set sends = greatest(sends - 1, 0), sent_at = now() - interval '1 minute'
      where email = lower(p_email);
  end if;
  if p_daily then
    update public.email_daily set sends = greatest(sends - 1, 0) where day = current_date;
  end if;
end;
$$;

revoke all on function public.claim_auth_email(text, int), public.release_auth_email(text, boolean, boolean) from public, anon, authenticated;
grant execute on function public.claim_auth_email(text, int), public.release_auth_email(text, boolean, boolean) to service_role;
