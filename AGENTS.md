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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

- Keep lead validation in a browser-safe module shared by form and server; server function imports must not drag privileged code into the client.
- Lead delivery status belongs on the durable lead record and success depends only on its save; integrations remain pending until destinations and credentials are configured.
- Load Meta only after separate marketing consent and deduplicate successful-lead events by saved lead ID; never send contact details in event parameters.
- Exclude generated Cloud clients and route metadata from repository formatting checks; platform-owned files must not be edited manually.
- Preserve the managed Cloudflare/Nitro preview integration in the Vite configuration; do not replace it with a Node-only server command.
- Keep customer records in typed central configuration with explicit publication and consent gates; development slots must never appear in production.
- Animate only the upper lifestyle-photo layer while leaving packaging static, with reduced-motion and visibility gates; this preserves readable labels without video downloads.
- Reserve a right-side contact rail for the global WhatsApp anchor so it cannot cover page controls.
