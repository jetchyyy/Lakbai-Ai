-- Chat with Ody (AI study coach): its own on/off switch (Admin > Feature flags).
-- Messages share the Ask Ody daily quota (ai_take / ai_finish), so no new tables.
insert into public.app_flags (key, enabled) values ('ody_chat', false) on conflict (key) do nothing;
