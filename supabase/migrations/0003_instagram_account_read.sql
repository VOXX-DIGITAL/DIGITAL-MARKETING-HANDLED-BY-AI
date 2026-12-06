-- Allow signed-in owners to read their connected Instagram account.
-- The existing owner_all RLS policy still limits rows to auth.uid().
grant usage on schema public to authenticated;
grant select on table public.instagram_accounts to authenticated;
