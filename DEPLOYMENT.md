# STUDIOZOIC — Vercel Production Deployment Guide

This project is pre-configured for **Vercel** (`Next.js 16 App Router`, `vercel.json`, Node.js `>=20`, security & media cache headers, and serverless `/api/contact`).

---

## Option A — Deploy Directly via Vercel CLI

From `c:\Users\param\studiozoic.in`:

```bash
npx vercel
```

When prompted:
- **Set up and deploy?** `Y`
- **Framework Preset:** `Next.js` (auto-detected)
- **Root Directory:** `./`

To promote directly to production:

```bash
npx vercel --prod
```

---

## Option B — Deploy via GitHub + Vercel

```bash
git init
git add .
git commit -m "feat: Studiozoic Creator's Universe production release"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

Then in [Vercel](https://vercel.com/new), import the repository and click **Deploy**.

---

## Environment Variables (Vercel Project → Settings → Environment Variables)

### Required for Contact Form Email Delivery (`/api/contact`)
| Variable | Description | Scope |
| --- | --- | --- |
| `RESEND_API_KEY` | Your Resend API key (`re_...`) | Server-only |
| `CONTACT_EMAIL` | Destination inbox (`studiozoic.in@gmail.com`) | Server-only |
| `FROM_EMAIL` | Verified sender in Resend (e.g. `Studiozoic <noreply@studiozoic.in>`) | Server-only |

*(Alternative SMTP fallback: `CONTACT_EMAIL`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`.)*

### Public Domain & Channels
| Variable | Recommended Value | Scope |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://studiozoic.in` | Public |
| `NEXT_PUBLIC_CONTACT_EMAIL` | `studiozoic.in@gmail.com` | Public |
| `NEXT_PUBLIC_INSTAGRAM_URL` | `https://www.instagram.com/studiozoic.in?knvt=MTlxdnA1Z2I0Yngxcw==` | Public |
| `NEXT_PUBLIC_INSTAGRAM_HANDLE` | `@studiozoic.in` | Public |

---

## Connect Custom Domain (`studiozoic.in`)

1. Open **Vercel Project → Settings → Domains**.
2. Add `studiozoic.in` and `www.studiozoic.in`.
3. Update DNS records at your domain registrar as instructed by Vercel (`A` record to `76.76.21.21` / `CNAME` to `cname.vercel-dns.com`).
4. Redeploy once SSL provisions so `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, and OpenGraph metadata resolve to `https://studiozoic.in`.
