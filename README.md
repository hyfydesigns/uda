# Uruan Development Association, USA, Inc — Website

The new website for [uruanusa.org](https://uruanusa.org), with an admin dashboard for editing all site content.

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · PostgreSQL + Drizzle ORM · Vercel Blob (images)

## What's included

### Public website
| Page | Notes |
| --- | --- |
| **Home** `/` | Hero, upcoming events (next 3; events happening now come first), About, Services, Executives, gallery preview, donate banner, contact form |
| **About** `/about` | About text, mission & vision, Executives, Board of Trustees, Services |
| **Events** `/events` | Grouped by date into **Happening now**, **Upcoming** and **Past**. Each event has its own page `/events/[slug]` |
| **Gallery** `/gallery` | Photo albums with a full-screen lightbox `/gallery/[slug]`. Albums can be linked to events |
| **Donate** `/donate` | Amount picker (one-time / monthly). The processor is plugged in later — see [Donations](#donations) |
| **Contact** `/contact` | Contact form; submissions appear in Admin → Messages |

All content from the original site (text, leadership, photos, logo, contact details) was copied into the seed data — see `src/lib/content-defaults.ts` and `public/images/`.

### Admin dashboard (`/admin`)
- **Site Content** – every piece of text and image: organization info, logo, contact details, social links, home hero, About text, Donate page, Contact text
- **Events** – create / edit / delete; date & time are entered in the site time zone (Site Content → General)
- **Photo Gallery** – albums, drag-and-drop multi-photo upload (photos are resized in the browser), captions, ordering, cover photo
- **Leadership** – Executives and Board of Trustees (photo, title, email, order, show/hide)
- **Services** – Services & Initiatives
- **Messages** – contact form inbox
- **Admin Users** – add/remove admins and change your password

## Local development

Requirements: Node.js 20.9+.

```bash
npm install
cp .env.example .env          # then set ADMIN_PASSWORD (and AUTH_SECRET)
npm run db:seed               # creates tables, content and the first admin
npm run dev                   # http://localhost:3000  — admin at /admin
```

With `DATABASE_URL` empty, an embedded PostgreSQL (PGlite) stored in `./.pglite` is used, so no database server is needed locally. Uploaded images go to `./uploads`. Set `SEED_SAMPLE_EVENTS=true` when seeding to add two sample events.

Useful scripts: `npm run db:migrate`, `npm run db:generate` (after changing `src/db/schema.ts`), `npm run db:studio`, `npm run lint`, `npm run typecheck`.

## Deployment

Recommended setup: **website on Vercel**, **PostgreSQL on Railway**, **images on Vercel Blob**.

### 1. Database on Railway
1. Create a Railway project → **New → Database → PostgreSQL**.
2. Copy the **public** connection string (`DATABASE_PUBLIC_URL`, under *Variables* / *Connect*).
3. Seed it once from your computer:
   ```bash
   DATABASE_URL="postgresql://…railway…" ADMIN_EMAIL=you@uruanusa.org ADMIN_PASSWORD="a-strong-password" npm run db:seed
   ```

### 2. Website on Vercel
1. Import the GitHub repo (`hyfydesigns/uda`) in Vercel — framework is detected automatically.
2. **Storage → Create → Blob** and connect it to the project (adds `BLOB_READ_WRITE_TOKEN`).
3. Add environment variables:
   | Name | Value |
   | --- | --- |
   | `DATABASE_URL` | Railway public connection string |
   | `AUTH_SECRET` | a long random string (`openssl rand -base64 32`) |
   | `NEXT_PUBLIC_SITE_URL` | `https://uruanusa.org` |
4. Deploy. The `vercel-build` script runs database migrations before each build.
5. **Settings → Domains** → add `uruanusa.org` and `www.uruanusa.org`, then update DNS at your registrar as Vercel instructs.

### Alternative: everything on Railway
`railway.json` is included. Add a service from the GitHub repo in the same Railway project as the database, set `DATABASE_URL=${{Postgres.DATABASE_URL}}`, `AUTH_SECRET`, `NEXT_PUBLIC_SITE_URL`, and either a Vercel Blob token or a **Volume** mounted at `/data` with `UPLOAD_DIR=/data/uploads`. Migrations run on start.

## Donations

The payment processor will be chosen later. Until then the Donate page shows the amount picker with a disabled button and a "coming soon" message. When the processor is ready, go to **Admin → Site Content → Donate page** and either:

- paste a **Donation link** (PayPal, Zeffy, Givebutter, Stripe Payment Link, …). `{amount}` and `{frequency}` in the link are replaced with the donor's choice, e.g. `https://www.paypal.com/donate?hosted_button_id=XXXX&amount={amount}`; or
- paste the processor's **embed code** to show its widget directly on the page.

For a fully custom integration (e.g. Stripe Checkout sessions) see `src/lib/donations.ts` and `src/components/site/DonateWidget.tsx`.

## Project structure

```
src/
  app/(site)/        public pages
  app/admin/         admin dashboard, login and server actions (actions.ts)
  app/api/           image upload + local file serving
  components/        site/ and admin/ UI components
  db/                Drizzle schema and client
  lib/               data access, auth, storage, defaults, helpers
  proxy.ts           protects /admin routes
scripts/             migrate & seed
drizzle/             SQL migrations
```
