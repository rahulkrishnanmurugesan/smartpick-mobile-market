# Roadmap

- [ ] User connects their MobileMart Supabase project (Settings → General → External Supabase → Connect). Waiting on the user.
- [ ] Then: create `public.products` if missing (id, name, brand, description, price, image_url, ram, storage, stock, is_active), insert 12 sample phones (2 each: Apple, Samsung, OnePlus, Redmi, Vivo, Oppo), point `src/lib/supabase.ts` at the connected project, show only active products, and check the Products section in the preview.
- [ ] Then: add `contact_messages` table for the contact form and test one submission.
