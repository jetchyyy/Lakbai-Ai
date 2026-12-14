-- The Worker's secret key (service_role) reads and writes these tables, but the two migrations
-- that created them didn't grant it access (earlier migrations do, e.g. billing.sql). Without
-- this, the admin Feature flags page and waitlist sign-ups fail with "permission denied".
-- Run after 20261215000001_nursing_track.sql. Safe to run more than once.

grant all on table public.app_flags, public.waitlist to service_role;
grant usage, select on sequence public.waitlist_id_seq to service_role;
grant execute on function public.can_use_nursing(text[], text) to service_role;
