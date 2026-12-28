-- =============================================================================
-- FICTION STUDIO — FIX TABLE GRANTS FOR SUPABASE ROLES (002)
-- Keeps Row Level Security (RLS) 100% ENABLED.
-- Grants only the minimum required table privileges so RLS policies evaluate.
-- Run this in Supabase Dashboard -> SQL Editor
-- =============================================================================

grant usage on schema public to anon, authenticated;

-- 1. admin_users: authenticated users may SELECT ONLY their own row (enforced by RLS)
revoke all on table public.admin_users from anon;
revoke all on table public.admin_users from authenticated;
grant select on table public.admin_users to authenticated;

-- 2. site_content: public read; admin-only write (enforced by RLS)
revoke all on table public.site_content from anon;
revoke all on table public.site_content from authenticated;
grant select on table public.site_content to anon, authenticated;
grant insert, update, delete on table public.site_content to authenticated;

-- 3. inquiries: public INSERT only; admin-only read/update/delete (enforced by RLS)
revoke all on table public.inquiries from anon;
revoke all on table public.inquiries from authenticated;
grant insert on table public.inquiries to anon, authenticated;
grant select, update, delete on table public.inquiries to authenticated;

-- 4. media_assets: public read; admin-only write (enforced by RLS)
revoke all on table public.media_assets from anon;
revoke all on table public.media_assets from authenticated;
grant select on table public.media_assets to anon, authenticated;
grant insert, update, delete on table public.media_assets to authenticated;

-- 5. Helper RPC
grant execute on function public.is_admin() to anon, authenticated;

-- Ensure RLS stays strictly enabled on all 4 tables
alter table public.admin_users enable row level security;
alter table public.site_content enable row level security;
alter table public.inquiries enable row level security;
alter table public.media_assets enable row level security;
