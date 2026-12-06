# Supabase setup

Create a project, run `supabase/migrations/0001_core.sql`, and copy the project URL and anon key to the app environment. Disable public registration and invite the owner account through Supabase Auth. RLS is enabled for user-owned records. Never put a service-role key in browser code. Storage buckets and upload policies remain to be added before media uploads.
