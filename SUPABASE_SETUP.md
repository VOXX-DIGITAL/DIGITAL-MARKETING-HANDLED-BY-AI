# Supabase setup

Create a project, run the SQL migrations in `supabase/migrations` in numeric order, and copy the project URL and anon key to the app environment. Disable public registration and invite the owner account through Supabase Auth. RLS is enabled for user-owned records; authenticated grants are limited by those owner policies. Never put a service-role key in browser code. The server creates the private media bucket when a JPEG is uploaded.
