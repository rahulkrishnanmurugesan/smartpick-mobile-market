# Roadmap

- [ ] Create `public.products` (id, name, brand, description, price, ram, storage, stock, image_url, is_active, created_at; RLS: public reads active rows only) with 12 sample phones. Waiting on the user's answer after they declined the first proposal.
- [ ] Then: switch `src/lib/products.ts` to the generated client (`@/integrations/supabase/client`, no service role), remove `src/lib/supabase.ts`, and test product loading in the preview. Do not publish.
- [ ] Contact form storage (`contact_messages`): depends on the same answer.
