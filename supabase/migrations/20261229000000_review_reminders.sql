-- Today's Review: the 7 PM reminder says what is due, and admins see how many people come back.

/**
 * Same schedule as before (from 7 PM Philippine time, once a day, to people who last studied
 * yesterday, 3 or 7 days ago). When items are due the message says how many and opens the review.
 * Due items come from the person's `cpa-srs` schedule, counting only the subjects of their
 * active license (`cpa-review`.subjects).
 */
create or replace function public.push_tick(p_limit int, p_now timestamptz default now())
returns table (subscription_id bigint, endpoint text, p256dh text, auth text, title text, body text, url text, tag text, expires_at timestamptz)
language plpgsql
security definer
set search_path = ''
as $$
#variable_conflict use_column
declare
  local_now timestamp := p_now at time zone 'Asia/Manila';
  today date := local_now::date;
begin
  delete from public.push_queue where expires_at <= p_now;

  if local_now::time >= '19:00' and local_now::time < '21:00' then
    insert into public.push_reminder_days (day) values (today) on conflict do nothing;
    if found then
      delete from public.push_reminder_days where day < today - 7;
      insert into public.push_queue (subscription_id, title, body, url, tag, send_after, expires_at)
      select s.id,
        case when d.due = 1 then '1 item is ready to review'
             when d.due > 1 then least(d.due, 99) || ' items are ready to review'
             when a.last_day = to_char(today - 1, 'YYYY-MM-DD') then
               case when a.streak >= 2 then 'Keep your ' || a.streak || '-day streak' else 'Make it 2 days in a row' end
             when a.last_day = to_char(today - 3, 'YYYY-MM-DD') then 'Ready for a quick review?'
             else 'Your review is waiting' end,
        case when d.due > 0 then
               case when d.top_count < d.due then 'Including ' || least(d.top_count, 99) || ' in ' || d.top_subject || '. ' else '' end ||
               case when a.last_day = to_char(today - 1, 'YYYY-MM-DD') and a.streak >= 2
                    then 'Review tonight to keep your ' || a.streak || '-day streak.'
                    else 'A few minutes now, before you forget.' end
             when a.last_day = to_char(today - 1, 'YYYY-MM-DD') then 'Answer a few questions before midnight.'
             else 'A few questions tonight will get you going again.' end,
        case when d.due > 0 then '/review' else '/play' end,
        'reminder', p_now, (today + time '21:00') at time zone 'Asia/Manila'
      from public.push_subscriptions s
      join public.push_prefs f on f.user_id = s.user_id and f.reminders
      join public.profiles p on p.id = s.user_id and not coalesce(p.suspended, false)
      -- This JSON comes from people's devices, so nothing in it is trusted to be a real date or number.
      cross join lateral (
        select u.data ->> 'lastActiveDate' as last_day,
               case when (u.data ->> 'streak') ~ '^\d{1,4}$' then (u.data ->> 'streak')::int else 0 end as streak
        from public.user_state u where u.user_id = s.user_id and u.key = 'cpa-user-stats'
      ) a
      cross join lateral (
        select coalesce(sum(c.n), 0)::int as due, coalesce(max(c.n), 0)::int as top_count,
               (array_agg(c.subject order by c.n desc, c.subject))[1] as top_subject
        from (
          select i.subject, count(*) as n
          from public.user_state u
          cross join lateral jsonb_each(case when jsonb_typeof(u.data) = 'object' then u.data else '{}'::jsonb end) e
          cross join lateral (select upper(split_part(regexp_replace(e.key, '^(gl|fc)-', ''), '-', 1)) as subject) i
          where u.user_id = s.user_id and u.key = 'cpa-srs'
            and (e.value ->> 'due') ~ '^\d{4}-\d{2}-\d{2}$' and (e.value ->> 'due') <= to_char(today, 'YYYY-MM-DD')
            and exists (
              select 1 from public.user_state r
              where r.user_id = s.user_id and r.key = 'cpa-review' and (r.data -> 'subjects') ? i.subject
            )
          group by i.subject
        ) c
      ) d
      where a.last_day in (to_char(today - 1, 'YYYY-MM-DD'), to_char(today - 3, 'YYYY-MM-DD'), to_char(today - 7, 'YYYY-MM-DD'));
    end if;
  end if;

  return query
  with due as (
    delete from public.push_queue q where q.id in (
      select id from public.push_queue where send_after <= p_now order by send_after, id limit p_limit for update skip locked
    )
    returning q.*
  )
  select s.id, s.endpoint, s.p256dh, s.auth, d.title, d.body, d.url, d.tag, d.expires_at
  from due d join public.push_subscriptions s on s.id = d.subscription_id;
end;
$$;

revoke all on function public.push_tick(int, timestamptz) from public, anon, authenticated;
grant execute on function public.push_tick(int, timestamptz) to service_role;

/**
 * How many new users come back: studied the day after signing up, in their second week (days
 * 7-13), and in their fifth (days 30-36). Sign-ups from the last 90 days whose window has passed.
 */
create or replace function public.admin_retention(p_now timestamptz default now())
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  with today as (select (p_now at time zone 'Asia/Manila')::date as d),
  u as (
    select au.id, (au.created_at at time zone 'Asia/Manila')::date as joined
    from auth.users au, today t
    where (au.created_at at time zone 'Asia/Manila')::date >= t.d - 90
  ),
  studied as (
    select distinct s.user_id, e ->> 'date' as day
    from public.user_state s
    cross join lateral jsonb_array_elements(case when jsonb_typeof(s.data) = 'array' then s.data else '[]'::jsonb end) e
    where s.key = 'cpa-daily-activity' and public._num(e -> 'questionsSolved') > 0
  ),
  windows (name, first_day, last_day) as (values ('day1', 1, 1), ('week2', 7, 13), ('month2', 30, 36))
  select jsonb_object_agg(x.name, jsonb_build_object('users', x.users, 'back', x.back)) from (
    select w.name, count(u.id) as users,
      count(u.id) filter (where exists (
        select 1 from studied st where st.user_id = u.id
          and st.day between to_char(u.joined + w.first_day, 'YYYY-MM-DD') and to_char(u.joined + w.last_day, 'YYYY-MM-DD')
      )) as back
    from windows w cross join today t left join u on u.joined + w.last_day < t.d
    group by w.name
  ) x;
$$;

revoke all on function public.admin_retention(timestamptz) from public, anon, authenticated;
grant execute on function public.admin_retention(timestamptz) to service_role;
