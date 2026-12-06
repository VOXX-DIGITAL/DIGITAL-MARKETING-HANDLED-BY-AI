-- User-facing content APIs can only operate on rows allowed by the existing owner RLS policies.
grant select, insert, update on table public.content_items to authenticated;
grant select, insert, update on table public.publishing_jobs to authenticated;
grant select, insert, update on table public.automation_settings to authenticated;
grant insert on table public.activity_logs to authenticated;

-- Server-only jobs use the service role and never expose its key to the browser.
grant select, insert, update, delete on table public.content_items to service_role;
grant select, insert, update, delete on table public.publishing_jobs to service_role;
grant select, insert, update, delete on table public.instagram_accounts to service_role;
grant select, insert on table public.media_assets to service_role;
grant select on table public.automation_settings to service_role;
grant select, insert on table public.publishing_attempts to service_role;
grant insert on table public.activity_logs to service_role;
