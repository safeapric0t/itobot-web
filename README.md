
# ITOBOT Website

## Admin content management

The admin panel manages localized page content in the `site_content` table.
Before using the Site Content tab:

1. Apply `supabase/migrations/20261210174500_site_content.sql` to the Supabase project.
2. Deploy the updated Edge Function with `supabase functions deploy projects-admin`.
3. Ensure the existing `project-images` Storage bucket is available for page image uploads.

The public site reads content through the table's select-only RLS policy. Admin
updates are sent through the authenticated `projects-admin` Edge Function.
