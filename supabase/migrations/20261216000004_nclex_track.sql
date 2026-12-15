-- NCLEX-RN track: flag, early access, license guard, sign-up trigger and leaderboard.
-- Run after 20261216000003_leaderboard_xp_per_track.sql. Safe to run more than once.

-- Feature flag (admins toggle it in the dashboard; the Worker reads it).
insert into public.app_flags (key, enabled) values ('nclex_enabled', false) on conflict (key) do nothing;

-- Profiles: allow the 'nclex' early access, the 'nclex' track and the RN subject codes.
-- (Drop by name where known; the early_access check was created inline, so also drop any
-- check on that column that the default name doesn't cover.)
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
  check (early_access <@ array['nursing', 'nclex']);

alter table public.profiles drop constraint if exists profiles_track_check;
alter table public.profiles add constraint profiles_track_check
  check (track in ('cpa', 'ctt', 'ctb', 'cb', 'cat', 'nle', 'nclex'));

alter table public.profiles drop constraint if exists profiles_focus_subjects_check;
alter table public.profiles add constraint profiles_focus_subjects_check
  check (focus_subjects <@ array['FAR','AFAR','AUD','TAX','RFBT','MAS','CTT','CTB','CB','CAT','NP1','NP2','NP3','NP4','NP5','RN1','RN2','RN3','RN4']);

/** May this profile use the NCLEX-RN track? Flag on, early access, or staff. */
create or replace function public.can_use_nclex(p_early text[], p_role text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce((select enabled from public.app_flags where key = 'nclex_enabled'), false)
      or 'nclex' = any(coalesce(p_early, '{}'))
      or coalesce(p_role, 'user') in ('viewer', 'admin');
$$;

/**
 * License change guard, as in 20261215000001 plus NCLEX-RN: users (through their own session)
 * can enter a gated track only when allowed, and switch at most once every 30 days (staff exempt).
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
      if new.track = 'nclex' and not public.can_use_nclex(old.early_access, old.role) then
        raise exception 'NCLEX-RN isn''t open yet.' using errcode = 'P0001';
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

-- Sign-up trigger: as in 20261215000001, plus 'nclex' (only while its flag is on; testers sign up
-- for another license and are switched by an admin) and the RN codes.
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
begin
  insert into public.profiles (id, first_name, track, status, year_level, target_exam, focus_subjects, daily_questions, terms_accepted_at)
  values (
    new.id,
    left(coalesce(meta ->> 'first_name', split_part(meta ->> 'full_name', ' ', 1), meta ->> 'name', ''), 60),
    case
      when meta ->> 'track' in ('cpa', 'ctt', 'ctb', 'cb', 'cat') then meta ->> 'track'
      when meta ->> 'track' = 'nle' and nursing_open then 'nle'
      when meta ->> 'track' = 'nclex' and nclex_open then 'nclex'
      else 'cpa'
    end,
    case when meta ->> 'status' in ('student', 'first-taker', 'retaker', 'working') then meta ->> 'status' end,
    case when (meta ->> 'year_level') ~ '^[1-5]$' then (meta ->> 'year_level')::smallint end,
    case when (meta ->> 'target_exam') ~ '^(\d{4}-\d{2}|later|unsure)$' then meta ->> 'target_exam' end,
    coalesce(
      array(
        select s from jsonb_array_elements_text(coalesce(meta -> 'focus_subjects', '[]'::jsonb)) as s
        where s in ('FAR', 'AFAR', 'AUD', 'TAX', 'RFBT', 'MAS', 'CTT', 'CTB', 'CB', 'CAT', 'NP1', 'NP2', 'NP3', 'NP4', 'NP5', 'RN1', 'RN2', 'RN3', 'RN4')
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

-- Leaderboard: like NLE, NCLEX-RN never gets pre-per-license (legacy) XP.
-- Leaderboard XP per license: each user is ranked by the XP of the license they are on now,
-- not the account-wide total (CPALE XP no longer shows on the NLE or NCLEX-RN boards).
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
      -- tracking counts for accounting licenses only (Nursing and NCLEX-RN came later).
      coalesce(public._num(gp.data -> 'xpByTrack' -> p.track), 0)
        + case when p.track in ('nle', 'nclex') then 0 else greatest(0,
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
