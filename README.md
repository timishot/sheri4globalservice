This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
# sheri4globalservice

## Admin back office (invoices & delivery notes)

Signed-in staff can create, edit, duplicate and export (PDF / Word) invoices and
delivery notes for **Rotak Global Logistics** and **Sheri4 Logistics** at `/admin`.

### Setup on Vercel

1. In the Vercel project, open **Storage**, create a **Turso** database and connect it
   to the project. That sets `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN`.
2. Under **Settings → Environment Variables**, add `ADMIN_USERNAME`, `ADMIN_PASSWORD`
   (long and unique) and `ADMIN_SESSION_SECRET`.
3. Redeploy, sign in at `/admin` and fill in each company's bank details in **Settings**.

### Setup on your own server

1. Use Node.js **22.13 or newer**.
2. Copy `.env.example` to `.env.local` and set `ADMIN_USERNAME`, `ADMIN_PASSWORD`
   and `ADMIN_SESSION_SECRET` (see the file for how to generate the secret).
3. Optionally set `ADMIN_DATA_DIR` to a folder outside the deploy directory.
4. `npm ci && npm run build && npm start` (run behind a process manager such as pm2
   or systemd, and a reverse proxy such as nginx with HTTPS).
5. Sign in at `/admin` and fill in each company's bank details in **Settings**.

### admin.yourdomain.com

Requests whose host starts with `admin.` are served from `/admin` automatically
(see `proxy.ts`). Point an `admin` DNS record at the server and add the subdomain
to the reverse proxy / HTTPS certificate. Make sure the proxy forwards the
original `Host` and sets `X-Forwarded-For` (used to limit failed logins).

### Install on an Android phone

The admin area is an installable web app (PWA); the public website is not.
Once the site is live over HTTPS, open `https://yourdomain.com/admin` (or
`https://admin.yourdomain.com`) in Chrome on the phone, sign in, then use the
⋮ menu → **Install app** / **Add to Home screen**. It opens full-screen as
"Back Office", with shortcuts for a new invoice or delivery note (long-press the
icon). Nothing is stored on the phone: without internet it shows an offline
screen. Files: `app/admin/manifest.webmanifest/route.ts`, `public/admin-sw.js`,
`public/admin-offline.html`, icons in `public/assets/icons/`.

### Backups

On Vercel, back up the Turso database from its dashboard.

On your own server, all documents and settings live in one file: `data/admin.sqlite` (or
`$ADMIN_DATA_DIR/admin.sqlite`). Back it up regularly, for example with a nightly
`sqlite3 admin.sqlite ".backup '/backups/admin-$(date +%F).sqlite'"`.
