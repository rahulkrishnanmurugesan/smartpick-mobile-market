# Roadmap

- [x] Products section reads active phones from the user's existing `public.products` table.
- [x] Phone photos shown from the site when `image_url` is empty.
- [ ] Contact form → `public.contact_messages` (bigint identity id, name, email, message, created_at; RLS, anon INSERT only). The user declined the proposed table change twice; waiting for them to approve it or create the table themselves. Then wire `ContactSection.tsx` to insert with success/error messages and test one submission. Do not publish.
