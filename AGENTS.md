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

- All visitor copy for conditions, services, articles, FAQs and navigation lives in `src/content/*.ts`; route files stay thin and render it through `src/components/site/templates.tsx`. Why: one place to review clinical wording.
- Every page is a static route file (no `$slug` routes), and content links are typed as `To` from `src/lib/paths.ts`. Why: a link to a missing page fails the typecheck and `src/test/app-routing.test.tsx`.
- New pages must be added to `requiredPaths` in `src/test/app-routing.test.tsx`. Why: the test is the route inventory.
- Cite medical sources inline with `[[key]]` markers resolved by `Rich` against `src/content/sources.ts`. Why: every claim keeps a working link.
- Form validation lives in `src/lib/enquiry.ts` (zod) and is covered by `src/test/enquiry.test.ts`; forms never send or store data and always end in `ConceptDialog`. Why: the site is a concept with no backend.
- Facts awaiting owner confirmation belong in `TODO(owner)` comments or private owner notes outside the public source tree, never in visitor copy or public routes.
- Each route sets head() through `seo()` in `src/lib/seo.ts`. Why: consistent titles, descriptions and self-referencing canonicals.
- Photos are CDN assets referenced through `src/lib/images.ts`; use the `Photo` component so size and lazy-loading are set.
