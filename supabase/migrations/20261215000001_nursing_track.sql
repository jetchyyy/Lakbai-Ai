-- Nursing (NLE) track: feature flag, early access for testers, and a 30-day limit on
-- switching licenses. Run after 20261215000000_waitlist.sql.

-- ---------------------------------------------------------------------------
-- Feature flags (admins toggle them in the dashboard; the Worker reads them).
-- ---------------------------------------------------------------------------
create table if not exists public.app_flags (
  key         text primary key check (key ~ '^[a-z0-9_]{2,40}$'),
  enabled     boolean not null default false,
  updated_at  timestamptz not null default now()
);
alter table public.app_flags enable row level security;
-- No policies: only the Worker's secret key reads and writes.
insert into public.app_flags (key, enabled) values ('nursing_enabled', false) on conflict (key) do nothing;

-- ---------------------------------------------------------------------------
-- Profiles: early access (set by admins only) and when the license last changed.
-- ---------------------------------------------------------------------------
alter table public.profiles
  add column if not exists early_access text[] not null default '{}' check (early_access <@ array['nursing']),
  add column if not exists track_changed_at timestamptz;

alter table public.profiles drop constraint if exists profiles_track_check;
alter table public.profiles add constraint profiles_track_check
  check (track in ('cpa', 'ctt', 'ctb', 'cb', 'cat', 'nle'));

alter table public.profiles drop constraint if exists profiles_focus_subjects_check;
alter table public.profiles add constraint profiles_focus_subjects_check
  check (focus_subjects <@ array['FAR','AFAR','AUD','TAX','RFBT','MAS','CTT','CTB','CB','CAT','NP1','NP2','NP3','NP4','NP5']);

/** May this profile use the Nursing track? Flag on, early access, or staff. */
create or replace function public.can_use_nursing(p_early text[], p_role text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce((select enabled from public.app_flags where key = 'nursing_enabled'), false)
      or 'nursing' = any(coalesce(p_early, '{}'))
      or coalesce(p_role, 'user') in ('viewer', 'admin');
$$;

/**
 * Guards license changes made by users (through their own session):
 * Nursing only when allowed, and at most one switch every 30 days (staff exempt).
 * Changes made with the secret key (admins, sign-up trigger) are not limited.
 */
create or replace function public.guard_track_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.track is distinct from old.track then
    if auth.uid() is not null then
      if new.track = 'nle' and not public.can_use_nursing(old.early_access, old.role) then
        raise exception 'Nursing isn''t open yet.' using errcode = 'P0001';
      end if;
      if old.track_changed_at is not null
         and old.track_changed_at > now() - interval '30 days'
         and coalesce(old.role, 'user') not in ('viewer', 'admin') then
        raise exception 'You can switch licenses again on %.', to_char(old.track_changed_at + interval '30 days', 'Mon DD, YYYY')
          using errcode = 'P0001';
      end if;
    end if;
    new.track_changed_at := now();
  end if;
  -- Users can't give themselves early access.
  if auth.uid() is not null and new.early_access is distinct from old.early_access then
    new.early_access := old.early_access;
  end if;
  return new;
end;
$$;

drop trigger if exists profiles_guard_track on public.profiles;
create trigger profiles_guard_track before update on public.profiles
  for each row execute function public.guard_track_change();

-- ---------------------------------------------------------------------------
-- Sign-up trigger: same as 20261205000000_tracks.sql, plus 'nle' (only while the flag
-- is on; testers sign up for another license and are switched by an admin) and NP codes.
-- ---------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  meta jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
  nursing_open boolean := coalesce((select enabled from public.app_flags where key = 'nursing_enabled'), false);
begin
  insert into public.profiles (id, first_name, track, status, year_level, target_exam, focus_subjects, daily_questions, terms_accepted_at)
  values (
    new.id,
    left(coalesce(meta ->> 'first_name', split_part(meta ->> 'full_name', ' ', 1), meta ->> 'name', ''), 60),
    case
      when meta ->> 'track' in ('cpa', 'ctt', 'ctb', 'cb', 'cat') then meta ->> 'track'
      when meta ->> 'track' = 'nle' and nursing_open then 'nle'
      else 'cpa'
    end,
    case when meta ->> 'status' in ('student', 'first-taker', 'retaker', 'working') then meta ->> 'status' end,
    case when (meta ->> 'year_level') ~ '^[1-5]$' then (meta ->> 'year_level')::smallint end,
    case when (meta ->> 'target_exam') ~ '^(\d{4}-\d{2}|later|unsure)$' then meta ->> 'target_exam' end,
    coalesce(
      array(
        select s from jsonb_array_elements_text(coalesce(meta -> 'focus_subjects', '[]'::jsonb)) as s
        where s in ('FAR', 'AFAR', 'AUD', 'TAX', 'RFBT', 'MAS', 'CTT', 'CTB', 'CB', 'CAT', 'NP1', 'NP2', 'NP3', 'NP4', 'NP5')
      ),
      '{}'
    ),
    case when (meta ->> 'daily_questions') ~ '^\d{1,3}$' and (meta ->> 'daily_questions')::int between 1 and 500
         then (meta ->> 'daily_questions')::smallint else 30 end,
    case when (meta ->> 'terms_accepted') = 'true' then now() end
  )
  on conflict (id) do nothing;

  if (meta ->> 'referral_code') ~ '^[A-Za-z0-9]{4,12}$' then
    perform public._attach_referral(new.id, meta ->> 'referral_code');
  end if;
  return new;
end;
$$;

-- Nursing question ids have a digit in the prefix (np1-001).
alter table public.question_reports drop constraint if exists question_reports_question_id_check;
alter table public.question_reports add constraint question_reports_question_id_check
  check (question_id ~ '^[a-z][a-z0-9]{1,3}-[0-9a-z-]{1,40}$');
