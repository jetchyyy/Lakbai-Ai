-- Feedback: remember which license track the reviewee was using (or 'general' for the app itself),
-- so admins can filter by license and each landing page shows its own testimonials.
-- Older rows were all sent while only the CPA reviewer was open, so they become 'cpa'.

alter table public.feedback
  add column if not exists track text not null default 'cpa'
    check (track in ('cpa', 'ctt', 'ctb', 'cb', 'cat', 'nle', 'nclex', 'general'));

alter table public.feedback alter column track set default 'general';

create index if not exists feedback_track_status_idx on public.feedback (track, status, created_at desc);

grant insert (track) on table public.feedback to authenticated;
