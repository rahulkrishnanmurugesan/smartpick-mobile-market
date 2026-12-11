<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Data comes from the user's own connected Supabase project through the generated client `@/integrations/supabase/client` (publishable key, RLS; no service role); never enable Lovable Cloud. Why: the user forbids a second database and service-role use.
- Do not create or alter tables in the user's Supabase unless they ask in that message. Why: they manage `public.products` themselves.
- The contact form inserts into `public.contact_messages` from the browser (insert-only RLS; never read it back with `.select()`). Why: visitors must not be able to read messages.
- Rows from `public.products` pass through `normalizeProduct` in `src/lib/products.ts` before the UI uses them. Why: column names in the user's table may vary.
- Phone photos are CDN assets under `src/assets/phones/`, used by `src/lib/product-photos.ts` only when a row's `image_url` is empty. Why: the user declined writing image links into `public.products`.
- Cart maths lives in pure functions in `src/lib/cart.ts`, tested in `src/test/cart.test.ts`; the cart is in-memory only. Why: demo scope, no checkout.
- The homepage is a single route (`src/routes/index.tsx`) made of sections in `src/components/site/`. Why: the user wants no extra pages.
