-- Let signed-in users save their LET level/major (profiles.let_major).
-- profiles uses column-level INSERT/UPDATE grants (20261130000002_admin.sql, 20261205000000_tracks.sql);
-- 20261223000000_let_track.sql added let_major but not its grants, so switching to LET failed with
-- "Could not save your profile." Safe to run more than once.
grant insert (let_major) on table public.profiles to authenticated;
grant update (let_major) on table public.profiles to authenticated;
