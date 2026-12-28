-- =============================================================================
-- FICTION STUDIO — FINAL SECURITY HARDENING (004)
-- Non-destructive migration for F-02 and F-03.
-- Run this once in Supabase Dashboard -> SQL Editor.
-- =============================================================================

-- F-02: Remove legacy unused adminSettings.pinCode and adminSettings.pinEnabled
-- Preserves adminSettings.totalViewsLabel and ALL other website content intact.
update public.site_content
set data = (data #- '{adminSettings,pinCode}') #- '{adminSettings,pinEnabled}',
    updated_at = now()
where id = 'primary'
  and (
    data #> '{adminSettings,pinCode}' is not null
    or data #> '{adminSettings,pinEnabled}' is not null
  );

-- F-03: Remove image/svg+xml from fiction-media allowed_mime_types (prevents SVG XSS)
-- Preserves all existing uploaded media, 50 MB limit, and PNG/JPG/WebP/GIF/video types.
update storage.buckets
set allowed_mime_types = array[
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'video/mp4',
  'video/webm',
  'video/quicktime'
],
file_size_limit = 52428800
where id = 'fiction-media';
