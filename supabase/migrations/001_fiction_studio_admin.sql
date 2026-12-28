-- =============================================================================
-- FICTION STUDIO ADMIN PANEL — SUPABASE MIGRATION (001)
-- Safe, idempotent PostgreSQL schema + Row Level Security (RLS) + Storage bucket
-- Run this in Supabase Dashboard -> SQL Editor
-- =============================================================================

-- 1. Admin allowlist table (only listed Supabase Auth users can edit site data)
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  role text not null default 'admin',
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

-- Helper function: checks whether the current JWT belongs to an authorized admin
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
  );
$$;

drop policy if exists "Admins can view own admin record" on public.admin_users;
create policy "Admins can view own admin record"
  on public.admin_users
  for select
  to authenticated
  using (user_id = auth.uid());

-- 2. Main website CMS content (single JSONB row: id = 'primary')
create table if not exists public.site_content (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id) on delete set null
);

alter table public.site_content enable row level security;

drop policy if exists "Public can read site content" on public.site_content;
create policy "Public can read site content"
  on public.site_content
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can insert site content" on public.site_content;
create policy "Admins can insert site content"
  on public.site_content
  for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admins can update site content" on public.site_content;
create policy "Admins can update site content"
  on public.site_content
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins can delete site content" on public.site_content;
create policy "Admins can delete site content"
  on public.site_content
  for delete
  to authenticated
  using (public.is_admin());

-- 3. Public Inquiries (Quote Modal + Contact Form)
create table if not exists public.inquiries (
  id text primary key,
  name text not null check (char_length(name) between 1 and 150),
  contact text not null check (char_length(contact) between 1 and 200),
  subject text not null check (char_length(subject) between 1 and 200),
  message text not null check (char_length(message) between 1 and 4000),
  source text not null default 'Quote Modal' check (source in ('Quote Modal', 'Contact Page')),
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.inquiries enable row level security;

-- Visitors can submit inquiries, never read other people's submissions
drop policy if exists "Public can submit inquiries" on public.inquiries;
create policy "Public can submit inquiries"
  on public.inquiries
  for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Admins can read inquiries" on public.inquiries;
create policy "Admins can read inquiries"
  on public.inquiries
  for select
  to authenticated
  using (public.is_admin());

drop policy if exists "Admins can update inquiries" on public.inquiries;
create policy "Admins can update inquiries"
  on public.inquiries
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins can delete inquiries" on public.inquiries;
create policy "Admins can delete inquiries"
  on public.inquiries
  for delete
  to authenticated
  using (public.is_admin());

-- 4. Media Library Metadata Table
create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  file_name text not null,
  storage_path text not null unique,
  public_url text not null,
  mime_type text not null,
  media_type text not null check (media_type in ('image', 'video')),
  size_bytes bigint not null default 0,
  uploaded_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);

alter table public.media_assets enable row level security;

drop policy if exists "Public can read media metadata" on public.media_assets;
drop policy if exists "Admins can read media metadata" on public.media_assets;
create policy "Admins can read media metadata"
  on public.media_assets
  for select
  to authenticated
  using (public.is_admin());

drop policy if exists "Admins can insert media metadata" on public.media_assets;
create policy "Admins can insert media metadata"
  on public.media_assets
  for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admins can update media metadata" on public.media_assets;
create policy "Admins can update media metadata"
  on public.media_assets
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins can delete media metadata" on public.media_assets;
create policy "Admins can delete media metadata"
  on public.media_assets
  for delete
  to authenticated
  using (public.is_admin());

-- 5. Storage Bucket for Cloud Media (Images & Videos)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'fiction-media',
  'fiction-media',
  true,
  52428800, -- 50 MB max per file
  array[
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
    'video/mp4',
    'video/webm',
    'video/quicktime'
  ]
)
on conflict (id) do update
set public = true,
    file_size_limit = 52428800;

-- Public bucket serves direct URLs without a storage.objects SELECT policy for anon.
drop policy if exists "Public can view fiction media" on storage.objects;
drop policy if exists "Admins can list fiction media" on storage.objects;
create policy "Admins can list fiction media"
  on storage.objects
  for select
  to authenticated
  using (bucket_id = 'fiction-media' and public.is_admin());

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

-- =============================================================================
-- 6. Explicit least-privilege table grants (required before RLS evaluation)
-- =============================================================================
grant usage on schema public to anon, authenticated;

revoke all on table public.admin_users from anon, authenticated;
grant select on table public.admin_users to authenticated;

revoke all on table public.site_content from anon, authenticated;
grant select on table public.site_content to anon, authenticated;
grant insert, update, delete on table public.site_content to authenticated;

revoke all on table public.inquiries from anon, authenticated;
grant insert on table public.inquiries to anon, authenticated;
grant select, update, delete on table public.inquiries to authenticated;

revoke all on table public.media_assets from anon, authenticated;
grant select, insert, update, delete on table public.media_assets to authenticated;

grant execute on function public.is_admin() to anon, authenticated;

-- =============================================================================
-- AFTER CREATING YOUR FIRST ADMIN USER IN SUPABASE AUTH -> USERS,
-- RUN THIS ONE LINE (replace email with your Supabase Auth admin email):
--
-- insert into public.admin_users (user_id, email)
-- select id, email from auth.users where email = 'anilmeher8@gmail.com'
-- on conflict (user_id) do nothing;
-- =============================================================================
