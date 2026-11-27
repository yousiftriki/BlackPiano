# Black Piano

Next.js site: **Home · Shows · Radio · Market** (Piano Market).

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Editing content

Everything editable lives in `src/content/`:

| File | What |
|---|---|
| `site.ts` | Name, email, social links, hero image/video |
| `shows.ts` | Shows. Past dates move to "Past" automatically. `status: "on-sale"` + `priceCents` enables ticket checkout |
| `radio.ts` | Fallback list of recordings (`videoId` = the part after `watch?v=`) |
| `products.ts` | Piano Market items |
| `logoDots.ts` | Generated dot positions for the logo, don't hand-edit |

Images go in `public/media/` and are referenced as `"/media/file.jpg"`. Anything without an image shows a piano-key placeholder.

## Integrations (env vars — copy `.env.example` to `.env.local`)

- **`YOUTUBE_CHANNEL_ID`**: Radio pulls the channel's latest uploads automatically (public RSS feed, no API key, refreshes hourly).
- **`STRIPE_SECRET_KEY`**: turns on "Buy tickets" for on-sale shows. Uses Stripe Checkout; prices are read server-side from `shows.ts`. Buyers land on `/tickets/thanks`.

Not built yet: ticket capacity limits / sold-out-by-count, door list or QR tickets (needs a Stripe webhook + database), and Market checkout.

## Hosting

Every push to `main` publishes a static copy to GitHub Pages: https://yousiftriki.github.io/BlackPiano/
(workflow: `.github/workflows/pages.yml`, built with `GITHUB_PAGES=true`, served from `/BlackPiano`).

GitHub Pages can't run server code, so ticket checkout (`src/app/api`) is left out of that build;
"Buy tickets" shows "on sale soon" there. For live ticket sales, deploy the same repo to a host that
runs Next.js (e.g. Vercel) and set `STRIPE_SECRET_KEY`.

Local files referenced in components go through `asset()` (`src/lib/asset.ts`) so they work under `/BlackPiano`.

Raw client assets live in `imgages/` locally and are git-ignored; only the reviewed, resized copies in
`public/` are published.
