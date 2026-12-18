-- Admin Users page: show each user's license (track) and filter by it.
-- Overview: count users per license.

-- The old 6-argument version is replaced by one with p_track; drop it so calls aren't ambiguous.
drop function if exists public.admin_list_users(text, text, text, text, int, int);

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
           or (p_track = 'accounting' and coalesce(p.track, 'cpa') not in ('nle', 'nclex')))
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

-- Users per license, for the admin Overview.
create or replace function public.admin_track_counts()
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(jsonb_object_agg(track, n), '{}'::jsonb)
  from (
    select coalesce(p.track, 'cpa') as track, count(*) as n
    from auth.users au left join public.profiles p on p.id = au.id
    group by 1
  ) x;
$$;

revoke all on function public.admin_track_counts() from public, anon, authenticated;
grant execute on function public.admin_track_counts() to service_role;
