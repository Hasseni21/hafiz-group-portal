# Hafiz Group Portal — MCP guidance

This app is the public website for Hafiz Group LLC, a Honolulu holding company with eight operating divisions across four phases. Access is OAuth: every call runs with the signed-in user's own app permissions.

## Terminology
- **The group** — Hafiz Group LLC, the parent holding company. Page `/`.
- **Divisions** — separate companies, each with its own page: Hafiz Federal (`/federal`, Phase I), Hafiz Wellness (`/wellness`, Phase I), Hafiz Build (`/build`, Phase II), Hafiz Realty (`/realty`, Phase II), Hafiz Living (`/living`, Phase III), Hafiz Dining (`/dining`, Phase III), Hafiz Hospitality (`/hospitality`, Phase IV), Hafiz Properties (`/properties`, Phase IV).
- **Phase** is the rollout sequence, not a status. Phase I is preparing to launch (January 2027); Phase II–IV are future-state divisions.
- Division keys (`federal`, `wellness`, `build`, `realty`, `living`, `dining`, `hospitality`, `properties`) appear in page paths.

## Tools
Data tools are generated from the app's entities as `<operation>_<entity>` (for example `query_contact`). This is currently a marketing site with no data collections, so the tool list may be empty.
- Start with a `query_` tool to read; reads are safe to repeat.
- Use `create_`, `update_` or `delete_` only when the signed-in user explicitly asks to change a record. Confirm the exact record first, and never delete in bulk.
- Tools run with the signed-in user's permissions. If a call is refused, that user lacks access — report it rather than retrying.
- If no tool matches the request, say the app does not expose that data yet instead of guessing.

## Answering about the business
Use the division pages for positioning. Each division is described as a company in development with its own phase.
- Only Hafiz Federal is preparing to launch (January 2027), and Hafiz Wellness is developing its franchise model.
- Never state that a future-state division (Build, Realty, Living, Dining, Hospitality, Properties) is open for business or taking clients.
- Inquiries are not submitted through MCP. The site's forms open a pre-addressed email draft to the group's contact address, so point the user to the form on the relevant division page.

## Do not
- Do not invent clients, contracts, certifications, revenue, headcount or dates.
- Do not claim any division is licensed, staffed or operating beyond what its page states.
- Do not expose the group's internal contact details beyond what the public pages already show.
