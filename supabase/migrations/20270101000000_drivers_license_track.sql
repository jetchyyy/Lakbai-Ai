-- Driver's License ('dl') track (LTO written exam): flag, early access value, subject codes, level, exam date,
-- license guard with the free Driver's License switch rule, sign-up trigger, leaderboard and admin users filter.
-- Built from 20261231000000_psychometrician_track.sql and keeps everything it allows.
-- Run after 20261231000000_psychometrician_track.sql. Safe to run more than once.
-- It does not redefine anything from 20261229000000_review_reminders.sql.
-- The waitlist table accepts any license slug, so 'dl' needs no change there.

-- Feature flag (admins toggle it in the dashboard; the Worker reads it).
insert into public.app_flags (key, enabled) values ('drivers_license_enabled', false) on conflict (key) do nothing;

-- Profiles: allow 'drivers-license' early access, the 'dl' track and its five subject codes.
-- (Drop by name where known; inline checks may have auto-generated names.)
do $$
declare c record;
begin
  for c in
    select con.conname
    from pg_constraint con
    join pg_class rel on rel.oid = con.conrelid
    join pg_namespace n on n.oid = rel.relnamespace
    where n.nspname = 'public' and rel.relname = 'profiles' and con.contype = 'c'
      and pg_get_constraintdef(con.oid) like '%early_access%'
  loop
    execute format('alter table public.profiles drop constraint %I', c.conname);
  end loop;
end $$;
alter table public.profiles add constraint profiles_early_access_check
  check (early_access <@ array['nursing', 'nclex', 'let', 'civil', 'electrical', 'mechanical', 'pharmacy', 'civil-service', 'psychometrician', 'drivers-license']);

alter table public.profiles drop constraint if exists profiles_track_check;
alter table public.profiles add constraint profiles_track_check
  check (track in ('cpa', 'ctt', 'ctb', 'cb', 'cat', 'nle', 'nclex', 'let', 'civil', 'ree', 'rme', 'mech', 'phle', 'cse', 'pmle', 'dl'));

alter table public.profiles drop constraint if exists profiles_focus_subjects_check;
alter table public.profiles add constraint profiles_focus_subjects_check
  check (focus_subjects <@ array[
    'FAR','AFAR','AUD','TAX','RFBT','MAS',
    'CTT','CTB','CB','CAT',
    'NP1','NP2','NP3','NP4','NP5',
    'RN1','RN2','RN3','RN4',
    'LGE','LPE','LENG','LFIL','LMAT','LSCI','LSOC','LVAL','LPED','LCAR','LAFA','LHE','LIA','LICT','LTVT',
    'CSTR','CMST','CHGE',
    'EMAT','ESAS','EEPS','MTEC','MPEC',
    'IPPE','MEMA','MDSP',
    'PCHEM','PCOG','PPRAC','PCOL','PCEUT','PQAQC',
    'VERB','NUMA','ANLY','CLER','GINF',
    'DEVP','ABNP','IOPS','PSAS',
    'DSGN','DRUL','DLAW','DSAF','DPRO'
  ]);

-- Level for Driver's License (Non-Professional or Professional). Changing it is free at any time.
alter table public.profiles add column if not exists dl_level text not null default 'nonpro';
alter table public.profiles drop constraint if exists profiles_dl_level_check;
alter table public.profiles add constraint profiles_dl_level_check check (dl_level in ('nonpro', 'pro'));
-- profiles uses column-level grants (see 20261223000001_let_major_grant.sql), so the new column needs its own.
grant insert (dl_level) on table public.profiles to authenticated;
grant update (dl_level) on table public.profiles to authenticated;

-- The license a person came from when they opened Driver's License. Only guard_track_change writes it:
-- there is deliberately no grant, so a user can't set it.
alter table public.profiles add column if not exists track_before_dl text;
alter table public.profiles drop constraint if exists profiles_track_before_dl_check;
alter table public.profiles add constraint profiles_track_before_dl_check
  check (track_before_dl is null or track_before_dl in ('cpa', 'ctt', 'ctb', 'cb', 'cat', 'nle', 'nclex', 'let', 'civil', 'ree', 'rme', 'mech', 'phle', 'cse', 'pmle'));

-- Exam date: Driver's License has no sittings, so people pick any date (YYYY-MM-DD) as well as a sitting month.
do $$
declare c record;
begin
  for c in
    select con.conname
    from pg_constraint con
    join pg_class rel on rel.oid = con.conrelid
    join pg_namespace n on n.oid = rel.relnamespace
    where n.nspname = 'public' and rel.relname = 'profiles' and con.contype = 'c'
      and pg_get_constraintdef(con.oid) like '%target_exam%'
  loop
    execute format('alter table public.profiles drop constraint %I', c.conname);
  end loop;
end $$;
alter table public.profiles add constraint profiles_target_exam_check
  check (target_exam ~ '^(\d{4}-\d{2}|\d{4}-\d{2}-\d{2}|later|unsure)$');

-- Feedback: allow 'dl' as a feedback track.
do $$
declare c record;
begin
  for c in
    select con.conname
    from pg_constraint con
    join pg_class rel on rel.oid = con.conrelid
    join pg_namespace n on n.oid = rel.relnamespace
    where n.nspname = 'public' and rel.relname = 'feedback' and con.contype = 'c'
      and pg_get_constraintdef(con.oid) like '%track%'
  loop
    execute format('alter table public.feedback drop constraint %I', c.conname);
  end loop;
end $$;
alter table public.feedback add constraint feedback_track_check
  check (track in ('cpa', 'ctt', 'ctb', 'cb', 'cat', 'nle', 'nclex', 'let', 'civil', 'ree', 'rme', 'mech', 'phle', 'cse', 'pmle', 'dl', 'general'));

/** May this profile use the Driver's License (LTO exam) track? Flag on, early access, or staff. */
create or replace function public.can_use_drivers_license(p_early text[], p_role text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce((select enabled from public.app_flags where key = 'drivers_license_enabled'), false)
      or 'drivers-license' = any(coalesce(p_early, '{}'))
      or coalesce(p_role, 'user') in ('viewer', 'admin');
$$;

/**
 * License change guard, as in 20261231000000 plus the Driver's License rule:
 *  - Entering 'dl' from another license is free: it does not touch track_changed_at, and it stores the
 *    license the person came from in track_before_dl (only this trigger writes it).
 *  - From 'dl', going back to that license is free too (track_changed_at is left alone, track_before_dl cleared).
 *  - Any other change follows the normal rule: users (through their own session) can enter a gated track only
 *    when allowed, and switch at most once every 30 days (staff exempt), and it sets track_changed_at.
 * Because free moves never touch track_changed_at, passing through 'dl' can neither skip nor restart the 30 days.
 * Someone who signed up on 'dl' has no track_before_dl, so their first switch is a normal one (free while
 * track_changed_at is null). Changes made with the secret key (admins, sign-up trigger) are not limited.
 */
create or replace function public.guard_track_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  free_move boolean := false;
begin
  -- Users can never write track_before_dl themselves: keep the stored value unless this trigger sets it below.
  if auth.uid() is not null then
    new.track_before_dl := old.track_before_dl;
  end if;

  if new.track is distinct from old.track then
    free_move := new.track = 'dl' or (old.track = 'dl' and old.track_before_dl is not null and new.track = old.track_before_dl);

    if auth.uid() is not null then
      if new.track = 'nle' and not public.can_use_nursing(old.early_access, old.role) then
        raise exception 'Nursing isn''t open yet.' using errcode = 'P0001';
      end if;
      if new.track = 'nclex' and not public.can_use_nclex(old.early_access, old.role) then
        raise exception 'NCLEX-RN isn''t open yet.' using errcode = 'P0001';
      end if;
      if new.track = 'let' and not public.can_use_let(old.early_access, old.role) then
        raise exception 'LET isn''t open yet.' using errcode = 'P0001';
      end if;
      if new.track = 'civil' and not public.can_use_civil(old.early_access, old.role) then
        raise exception 'Civil Engineering isn''t open yet.' using errcode = 'P0001';
      end if;
      -- Moving between REE and RME still counts as a license switch.
      if new.track in ('ree', 'rme') and not public.can_use_electrical(old.early_access, old.role) then
        raise exception 'The electrical licenses aren''t open yet.' using errcode = 'P0001';
      end if;
      if new.track = 'mech' and not public.can_use_mechanical(old.early_access, old.role) then
        raise exception 'Mechanical Engineer isn''t open yet.' using errcode = 'P0001';
      end if;
      if new.track = 'phle' and not public.can_use_pharmacy(old.early_access, old.role) then
        raise exception 'Pharmacist Licensure Exam isn''t open yet.' using errcode = 'P0001';
      end if;
      if new.track = 'cse' and not public.can_use_civil_service(old.early_access, old.role) then
        raise exception 'The Civil Service Exam isn''t open yet.' using errcode = 'P0001';
      end if;
      if new.track = 'pmle' and not public.can_use_psychometrician(old.early_access, old.role) then
        raise exception 'Psychometricians Licensure Exam isn''t open yet.' using errcode = 'P0001';
      end if;
      if new.track = 'dl' and not public.can_use_drivers_license(old.early_access, old.role) then
        raise exception 'Driver''s License isn''t open yet.' using errcode = 'P0001';
      end if;
      if not free_move
         and old.track_changed_at is not null
         and old.track_changed_at > now() - interval '30 days'
         and coalesce(old.role, 'user') not in ('viewer', 'admin') then
        raise exception 'You can switch licenses again on %.', to_char(old.track_changed_at + interval '30 days', 'Mon DD, YYYY')
          using errcode = 'P0001';
      end if;
    end if;

    if new.track = 'dl' then
      -- Entering Driver's License: remember where they came from; the 30-day clock is untouched.
      new.track_before_dl := old.track;
    else
      -- Leaving it (back or elsewhere) clears the note; only a normal switch restarts the 30 days.
      new.track_before_dl := null;
      if not free_move then
        new.track_changed_at := now();
      end if;
    end if;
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

-- Sign-up trigger: as in 20261231000000, plus 'dl' (only while its flag is on; testers sign up for
-- another license and are switched by an admin), dl_level, dated exams and the five subject codes.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  meta jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
  nursing_open boolean := coalesce((select enabled from public.app_flags where key = 'nursing_enabled'), false);
  nclex_open boolean := coalesce((select enabled from public.app_flags where key = 'nclex_enabled'), false);
  let_open boolean := coalesce((select enabled from public.app_flags where key = 'let_enabled'), false);
  civil_open boolean := coalesce((select enabled from public.app_flags where key = 'civil_enabled'), false);
  electrical_open boolean := coalesce((select enabled from public.app_flags where key = 'electrical_enabled'), false);
  mechanical_open boolean := coalesce((select enabled from public.app_flags where key = 'mechanical_enabled'), false);
  pharmacy_open boolean := coalesce((select enabled from public.app_flags where key = 'pharmacy_enabled'), false);
  civil_service_open boolean := coalesce((select enabled from public.app_flags where key = 'civil_service_enabled'), false);
  psychometrician_open boolean := coalesce((select enabled from public.app_flags where key = 'psychometrician_enabled'), false);
  drivers_license_open boolean := coalesce((select enabled from public.app_flags where key = 'drivers_license_enabled'), false);
begin
  insert into public.profiles (id, first_name, track, status, year_level, target_exam, focus_subjects, daily_questions, let_major, cse_level, dl_level, terms_accepted_at)
  values (
    new.id,
    left(coalesce(meta ->> 'first_name', split_part(meta ->> 'full_name', ' ', 1), meta ->> 'name', ''), 60),
    case
      when meta ->> 'track' in ('cpa', 'ctt', 'ctb', 'cb', 'cat') then meta ->> 'track'
      when meta ->> 'track' = 'nle' and nursing_open then 'nle'
      when meta ->> 'track' = 'nclex' and nclex_open then 'nclex'
      when meta ->> 'track' = 'let' and let_open then 'let'
      when meta ->> 'track' = 'civil' and civil_open then 'civil'
      when meta ->> 'track' in ('ree', 'rme') and electrical_open then meta ->> 'track'
      when meta ->> 'track' = 'mech' and mechanical_open then 'mech'
      when meta ->> 'track' = 'phle' and pharmacy_open then 'phle'
      when meta ->> 'track' = 'cse' and civil_service_open then 'cse'
      when meta ->> 'track' = 'pmle' and psychometrician_open then 'pmle'
      when meta ->> 'track' = 'dl' and drivers_license_open then 'dl'
      else 'cpa'
    end,
    case when meta ->> 'status' in ('student', 'first-taker', 'retaker', 'working') then meta ->> 'status' end,
    case when (meta ->> 'year_level') ~ '^[1-5]$' then (meta ->> 'year_level')::smallint end,
    case when (meta ->> 'target_exam') ~ '^(\d{4}-\d{2}|\d{4}-\d{2}-\d{2}|later|unsure)$' then meta ->> 'target_exam' end,
    coalesce(
      array(
        select s from jsonb_array_elements_text(coalesce(meta -> 'focus_subjects', '[]'::jsonb)) as s
        where s in (
          'FAR', 'AFAR', 'AUD', 'TAX', 'RFBT', 'MAS',
          'CTT', 'CTB', 'CB', 'CAT',
          'NP1', 'NP2', 'NP3', 'NP4', 'NP5',
          'RN1', 'RN2', 'RN3', 'RN4',
          'LGE', 'LPE', 'LENG', 'LFIL', 'LMAT', 'LSCI', 'LSOC', 'LVAL', 'LPED', 'LCAR', 'LAFA', 'LHE', 'LIA', 'LICT', 'LTVT',
          'CSTR', 'CMST', 'CHGE',
          'EMAT', 'ESAS', 'EEPS', 'MTEC', 'MPEC',
          'IPPE', 'MEMA', 'MDSP',
          'PCHEM', 'PCOG', 'PPRAC', 'PCOL', 'PCEUT', 'PQAQC',
          'VERB', 'NUMA', 'ANLY', 'CLER', 'GINF',
          'DEVP', 'ABNP', 'IOPS', 'PSAS',
          'DSGN', 'DRUL', 'DLAW', 'DSAF', 'DPRO'
        )
      ),
      '{}'
    ),
    case when (meta ->> 'daily_questions') ~ '^\d{1,3}$' and (meta ->> 'daily_questions')::int between 1 and 500
         then (meta ->> 'daily_questions')::smallint else 30 end,
    case when meta ->> 'track' = 'let' and let_open
          and (meta ->> 'let_major') in ('LENG', 'LFIL', 'LMAT', 'LSCI', 'LSOC', 'LVAL', 'LPED', 'LCAR', 'LAFA', 'LHE', 'LIA', 'LICT', 'LTVT')
         then meta ->> 'let_major' end,
    case when meta ->> 'cse_level' = 'sub' then 'sub' else 'prof' end,
    case when meta ->> 'dl_level' = 'pro' then 'pro' else 'nonpro' end,
    case when (meta ->> 'terms_accepted') = 'true' then now() end
  )
  on conflict (id) do nothing;

  if (meta ->> 'referral_code') ~ '^[A-Za-z0-9]{4,12}$' then
    perform public._attach_referral(new.id, meta ->> 'referral_code');
  end if;
  return new;
end;
$$;

-- Leaderboard: like the other tracks added later, the Driver's License exam never gets pre-per-license (legacy) XP.
create or replace function public.get_leaderboard(
  p_board text default 'overall',
  p_track text default null,
  p_user_id uuid default null,
  p_limit int default 25
)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  with base as (
    select
      p.id as user_id,
      coalesce(nullif(split_part(trim(p.first_name), ' ', 1), ''), 'Reviewee') as name,
      p.track,
      p.created_at,
      -- XP of the license the user is on now (xpByTrack); XP from before per-license
      -- tracking counts for accounting licenses only (the other licenses came later).
      coalesce(public._num(gp.data -> 'xpByTrack' -> p.track), 0)
        + case when p.track in ('nle', 'nclex', 'let', 'civil', 'ree', 'rme', 'mech', 'phle', 'cse', 'pmle', 'dl') then 0 else greatest(0,
            coalesce(public._num(gp.data -> 'xp'), 0)
            - coalesce((
                select sum(coalesce(public._num(e.value), 0))
                from jsonb_each(
                  case when jsonb_typeof(gp.data -> 'xpByTrack') = 'object' then gp.data -> 'xpByTrack' else '{}'::jsonb end
                ) e
              ), 0)
          ) end as xp,
      gp.data as game_data,
      ps.data as pet_data
    from public.profiles p
    join public.user_state gp on gp.user_id = p.id and gp.key = 'cpa-game-progress'
    left join public.user_state ps on ps.user_id = p.id and ps.key = 'cpa-pet' and p_board = 'pet'
    where not coalesce(p.suspended, false)
      and (p_track is null or p.track = p_track)
  ),
  scored as (
    select
      b.user_id,
      b.name,
      b.track,
      b.created_at,
      b.xp,
      b.pet_data,
      case
        when p_board = 'overall' then b.xp
        when p_board = 'lightning' then (
          select max((kv.value)::numeric)
          from jsonb_each_text(coalesce(b.game_data -> 'best', '{}'::jsonb)) kv
          where kv.key like 'lightning:%' and kv.value ~ '^\d+(\.\d+)?$' and (kv.value)::numeric > 0
        )
        when p_board = 'match' then (
          select min((kv.value)::numeric)
          from jsonb_each_text(coalesce(b.game_data -> 'best', '{}'::jsonb)) kv
          where kv.key like 'match:%' and kv.value ~ '^\d+(\.\d+)?$' and (kv.value)::numeric >= 2
        )
        when p_board = 'run' then nullif(public._num(b.game_data -> 'counters' -> 'runs'), 0)
        when p_board = 'crossword' then nullif(public._num(b.game_data -> 'counters' -> 'crosswords'), 0)
        when p_board = 'snl' then nullif(public._num(b.game_data -> 'counters' -> 'snlWins'), 0)
        when p_board = 'boss' then nullif(public._num(b.game_data -> 'counters' -> 'bossWins'), 0)
        when p_board = 'daily' then public._num(
          b.game_data -> 'best' -> ('daily:' || to_char(now() at time zone 'Asia/Manila', 'YYYY-MM-DD'))
        )
        when p_board = 'pet' then nullif(public._num(b.pet_data -> 'growth'), 0)
        else null
      end as score
    from base b
  ),
  ranked as (
    select
      s.user_id,
      s.name,
      s.track,
      s.xp,
      s.score,
      s.pet_data,
      row_number() over (
        order by
          case when p_board = 'match' then s.score end asc nulls last,
          case when p_board <> 'match' then s.score end desc nulls last,
          s.xp desc,
          s.created_at asc
      ) as rank
    from scored s
    where s.score is not null and s.score > 0
  )
  select jsonb_build_object(
    'entries', coalesce((
      select jsonb_agg(
        jsonb_build_object(
          'rank', r.rank,
          'userId', r.user_id,
          'name', r.name,
          'track', r.track,
          'xp', r.xp,
          'score', r.score,
          'isMe', (p_user_id is not null and r.user_id = p_user_id),
          'pet', case when p_board = 'pet' and r.pet_data is not null then jsonb_build_object(
            'name', left(coalesce(r.pet_data ->> 'name', ''), 20),
            'species', r.pet_data ->> 'species',
            'growth', public._num(r.pet_data -> 'growth'),
            'wearing', case when jsonb_typeof(r.pet_data -> 'wearing') = 'object' then r.pet_data -> 'wearing' else '{}'::jsonb end
          ) end
        )
        order by r.rank
      )
      from (
        select * from ranked
        order by rank
        limit least(greatest(p_limit, 1), 50)
      ) r
    ), '[]'::jsonb),
    'me', (
      select jsonb_build_object(
        'rank', r.rank,
        'userId', r.user_id,
        'name', r.name,
        'track', r.track,
        'xp', r.xp,
        'score', r.score,
        'isMe', true
      )
      from ranked r
      where p_user_id is not null and r.user_id = p_user_id
      limit 1
    )
  );
$$;

revoke all on function public.get_leaderboard(text, text, uuid, int) from public, anon, authenticated;
grant execute on function public.get_leaderboard(text, text, uuid, int) to service_role;

-- Admin Users list: count Driver's License under driving, not accounting.
create or replace function public.admin_list_users(
  p_search text default null,
  p_status text default null,
  p_role text default null,
  p_sort text default 'joined',
  p_limit int default 25,
  p_offset int default 0,
  p_track text default null
)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  with rows as (
    select au.id, au.email, coalesce(au.raw_app_meta_data ->> 'provider', 'email') as provider,
           au.created_at, au.last_sign_in_at,
           p.first_name, p.status, p.year_level, p.target_exam, p.daily_questions, p.focus_subjects,
           coalesce(p.track, 'cpa') as track,
           coalesce(p.role, 'user') as role, coalesce(p.suspended, false) as suspended, p.pro_until, p.last_active_at,
           public._num(st.data -> 'streak') as streak,
           public._num(st.data -> 'totalQuestionsAttempted') as answered,
           public._num(st.data -> 'totalCorrectQuestions') as correct,
           public._num(gp.data -> 'xp') as xp
    from auth.users au
    left join public.profiles p on p.id = au.id
    left join public.user_state st on st.user_id = au.id and st.key = 'cpa-user-stats'
    left join public.user_state gp on gp.user_id = au.id and gp.key = 'cpa-game-progress'
    where (p_search is null or au.email ilike '%' || p_search || '%' or p.first_name ilike '%' || p_search || '%')
      and (p_status is null or p.status = p_status or (p_status = 'unanswered' and p.status is null))
      and (p_role is null or coalesce(p.role, 'user') = p_role or (p_role = 'staff' and p.role in ('viewer', 'admin')))
      and (p_track is null or coalesce(p.track, 'cpa') = p_track
           or (p_track = 'nursing' and p.track in ('nle', 'nclex'))
           or (p_track = 'pharmacy' and p.track = 'phle')
           or (p_track = 'teaching' and p.track = 'let')
           or (p_track = 'engineering' and p.track in ('civil', 'ree', 'rme', 'mech'))
           or (p_track = 'government' and p.track = 'cse')
           or (p_track = 'psychology' and p.track = 'pmle')
           or (p_track = 'driving' and p.track = 'dl')
           or (p_track = 'accounting' and coalesce(p.track, 'cpa') not in ('nle', 'nclex', 'let', 'civil', 'ree', 'rme', 'mech', 'phle', 'cse', 'pmle', 'dl')))
  )
  select jsonb_build_object(
    'total', (select count(*) from rows),
    'rows', coalesce((
      select jsonb_agg(to_jsonb(r)) from (
        select * from rows
        order by
          case when p_sort = 'active' then last_active_at end desc nulls last,
          case when p_sort = 'answered' then answered end desc nulls last,
          case when p_sort = 'xp' then xp end desc nulls last,
          case when p_sort = 'name' then lower(coalesce(first_name, email)) end asc,
          created_at desc
        limit least(greatest(p_limit, 1), 100) offset greatest(p_offset, 0)
      ) r
    ), '[]'::jsonb)
  );
$$;

revoke all on function public.admin_list_users(text, text, text, text, int, int, text) from public, anon, authenticated;
grant execute on function public.admin_list_users(text, text, text, text, int, int, text) to service_role;
