-- Leaderboard XP per license: each user is ranked by the XP of the license they are on now,
-- not the account-wide total (CPALE XP no longer shows on the NLE board).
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
      -- tracking counts for accounting licenses only (Nursing came later).
      coalesce(public._num(gp.data -> 'xpByTrack' -> p.track), 0)
        + case when p.track = 'nle' then 0 else greatest(0,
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
