# Dan & Yen — Wedding Website

Private source repository of the wedding invitation for January 30, 2027.

- `web/`: HTML, CSS, browser JavaScript and original photo assets.
- `worker/`: Worker routing, persistent RSVP endpoint and owner-only dashboard.
- `drizzle/`: SQL migration to create the RSVP database.
- `scripts/`: Build and regression checks.

Build with Node.js 20+:

```sh
node scripts/build.mjs
node scripts/test.mjs
```

The build embeds the web assets into `dist/server/index.js`. The existing hosted site uses a Cloudflare Worker, D1 binding `DB`, and ChatGPT Sites trusted identity headers. To host independently, configure your own D1 database, apply the migration, and replace the dashboard's authentication check with your hosting provider's verified authentication before allowing public traffic. Do not trust arbitrary client-provided identity headers.

This repository contains source assets and configuration only, not live guest responses, login credentials, or deployment tokens. Keep it private because it contains personal wedding photos and event information.
