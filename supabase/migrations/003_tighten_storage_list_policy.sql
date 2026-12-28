-- =============================================================================
-- FICTION STUDIO — TIGHTEN STORAGE LIST POLICY (003)
-- Fixes Supabase warning: "Clients can list all files in this bucket."
--
-- Why this is safe:
--   `fiction-media` is a PUBLIC bucket, so direct image/video URLs
--   (/storage/v1/object/public/fiction-media/...) keep working for ALL visitors
--   WITHOUT needing a SELECT policy on storage.objects for `anon`.
--   Only authenticated admins in public.admin_users will be able to list files.
-- =============================================================================

-- 1. Replace overly broad SELECT policy on storage.objects with admin-only listing
drop policy if exists "Public can view fiction media" on storage.objects;
drop policy if exists "Admins can list fiction media" on storage.objects;
create policy "Admins can list fiction media"
  on storage.objects
  for select
  to authenticated
  using (bucket_id = 'fiction-media' and public.is_admin());

-- 2. Verify existing upload/update/delete policies stay admin-only (no changes if identical)
drop policy if exists "Admins can upload fiction media" on storage.objects;
create policy "Admins can upload fiction media"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'fiction-media' and public.is_admin());

drop policy if exists "Admins can update fiction media" on storage.objects;
create policy "Admins can update fiction media"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'fiction-media' and public.is_admin())
  with check (bucket_id = 'fiction-media' and public.is_admin());

drop policy if exists "Admins can delete fiction media" on storage.objects;
create policy "Admins can delete fiction media"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'fiction-media' and public.is_admin());

-- 3. Optional extra hardening: restrict media_assets metadata listing to admins only
-- (Public website uses direct URLs stored in site_content.data, never queries media_assets.)
revoke select on table public.media_assets from anon;
drop policy if exists "Public can read media metadata" on public.media_assets;
drop policy if exists "Admins can read media metadata" on public.media_assets;
create policy "Admins can read media metadata"
  on public.media_assets
  for select
  to authenticated
  using (public.is_admin());
