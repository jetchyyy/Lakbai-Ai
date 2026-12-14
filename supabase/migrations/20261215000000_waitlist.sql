-- Waitlists for licenses that aren't live yet (Nursing first).
-- Run after 20261214000000_spin_stacking.sql.
--
-- Visitors usually have no account, so the Worker inserts with the secret key after
-- validating and rate-limiting. No one else can read or write this table directly.
create table if not exists public.waitlist (
  id          bigint generated always as identity primary key,
  license     text not null check (license ~ '^[a-z0-9-]{2,30}$'),
  email       text not null check (email ~ '^[^\s@]+@[^\s@]+\.[^\s@]+$' and char_length(email) <= 200),
  name        text not null check (char_length(name) between 2 and 80),
  school      text check (char_length(school) <= 120),
  -- Month the person plans to take the board exam, as YYYY-MM.
  exam_month  text check (exam_month ~ '^20[2-9][0-9]-(0[1-9]|1[0-2])$'),
  user_id     uuid references auth.users (id) on delete set null,
  created_at  timestamptz not null default now(),
  unique (license, email)
);
create index if not exists waitlist_license_idx on public.waitlist (license, created_at desc);
alter table public.waitlist enable row level security;
-- No policies: only the Worker's secret key reads and writes.
