# Marketing Website — Developer Handoff Guide

**Project**: Vertikal / CertFocus Marketing Website
**Stack**: Next.js 14 (App Router) · TypeScript · Tailwind CSS · Resend · Vercel
**Last updated**: See git log

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Local Development Setup](#2-local-development-setup)
3. [Environment Variables](#3-environment-variables)
4. [Adding New Pages](#4-adding-new-pages)
5. [Updating Existing Content](#5-updating-existing-content)
6. [Working with Components](#6-working-with-components)
7. [Styling & Design Tokens](#7-styling--design-tokens)
8. [Email / Contact Form](#8-email--contact-form)
9. [SEO & Metadata](#9-seo--metadata)
10. [Sitemap & robots.txt](#10-sitemap--robotstxt)
11. [Deploying to Vercel](#11-deploying-to-vercel)
12. [Custom Domain & DNS](#12-custom-domain--dns)
13. [Post-Deploy Checklist](#13-post-deploy-checklist)
14. [Troubleshooting](#14-troubleshooting)

---

## 1. Project Overview

This is a Next.js 14 App Router marketing website. Key architectural points:

- **App Router** — all pages live under `app/`. Server Components by default; use `"use client"` only when needed (forms, interactivity, browser APIs).
- **No database** — content is in JSX/TSX files and static data files. No CMS at this time.
- **Email** — contact forms send via [Resend](https://resend.com) through a Next.js API Route at `app/api/contact/route.ts`.
- **Hosting** — Vercel. Every push to `main` triggers a production deployment. Every pull request gets a unique preview URL.

---

## 2. Local Development Setup

### Prerequisites

- Node.js 20+ (check with `node -v`)
- npm or pnpm (project uses npm by default)
- A Resend account and API key (for testing forms locally)

### First-time setup

```bash
# 1. Clone the repo
git clone https://github.com/<org>/<repo>.git
cd <repo>

# 2. Install dependencies
npm install

# 3. Copy environment variables
cp .env.example .env.local
# Then fill in the values — see Section 3

# 4. Start the dev server
npm run dev
# → http://localhost:3000
```

### Useful scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start local dev server with hot reload |
| `npm run build` | Production build (catches TypeScript + ESLint errors) |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint |
| `npm run postbuild` | Auto-runs after build — generates sitemap + robots.txt |

> **Always run `npm run build` before pushing** to catch type errors before they break the Vercel deployment.

---

## 3. Environment Variables

### Where they live

| Environment | File |
|---|---|
| Local development | `.env.local` (gitignored — never commit this) |
| Vercel (preview + production) | Vercel Dashboard → Project → Settings → Environment Variables |

### Required variables

| Variable | Example value | Purpose |
|---|---|---|
| `RESEND_API_KEY` | `re_abc123...` | Authenticates with Resend API. Get from [resend.com/api-keys](https://resend.com/api-keys). |
| `CONTACT_TO_EMAIL` | `leads@yourdomain.com` | Where contact form submissions are delivered. |
| `CONTACT_FROM_EMAIL` | `contact@yourdomain.com` | The verified sender address in Resend. Must be a domain you've verified in Resend. |
| `NEXT_PUBLIC_SITE_URL` | `https://yourdomain.com` | Used for sitemap generation and Open Graph canonical URLs. No trailing slash. |

### Adding a new environment variable

1. Add it to `.env.local` for local development.
2. Go to **Vercel Dashboard → [Project] → Settings → Environment Variables**.
3. Add the variable for all environments (Production, Preview, Development).
4. Redeploy if the variable is needed immediately (Vercel doesn't auto-redeploy on env var changes).

> **Security rule**: Variables starting with `NEXT_PUBLIC_` are exposed to the browser. Never prefix secret keys (API keys, tokens) with `NEXT_PUBLIC_`.

---

## 4. Adding New Pages

### Simple static page

1. Create a new folder under `app/`:

```
app/
└── about-us/
    └── page.tsx
```

2. Write the page component:

```tsx
// app/about-us/page.tsx
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us | YourCompany',
  description: 'Learn about our mission and the team behind YourCompany.',
}

export default function AboutUsPage() {
  return (
    <main>
      <h1>About Us</h1>
      {/* your content */}
    </main>
  )
}
```

3. The page is now live at `/about-us`. No routing config needed — the folder name is the URL.

### Nested pages

```
app/
└── blog/
    ├── page.tsx          → /blog
    └── [slug]/
        └── page.tsx      → /blog/anything
```

### Adding the page to navigation

Navigation links are in `components/Nav.tsx` (or similar — check the component folder). Add your new route to the nav links array:

```tsx
const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about-us', label: 'About Us' },   // ← add here
  { href: '/contact', label: 'Contact' },
]
```

### Updating the sitemap

The sitemap is auto-generated from `next-sitemap.config.js` on every build. For static pages it picks them up automatically. If you use dynamic routes (e.g. `/blog/[slug]`), add a `generateSitemapEntries` function — see `next-sitemap` docs.

---

## 5. Updating Existing Content

### Page copy (headings, paragraphs, CTAs)

All copy lives directly in the page and component `.tsx` files. Search for the text string in your editor to find where it lives:

```bash
# Find where a specific string appears
grep -r "Your heading text" app/ components/
```

Edit the file, save, and the dev server hot-reloads. Push to deploy.

### Images

Images live in `public/`. To update an image:

1. Drop the new file into `public/` (e.g., `public/images/hero.jpg`).
2. Reference it in code via `next/image`:

```tsx
import Image from 'next/image'

<Image
  src="/images/hero.jpg"
  alt="Descriptive alt text"
  width={1200}
  height={600}
  priority   // add this for above-the-fold images
/>
```

> Always provide accurate `width` and `height` to prevent layout shift. Use the actual pixel dimensions of the source image.

### Colours, fonts, spacing (design tokens)

See [Section 7 — Styling & Design Tokens](#7-styling--design-tokens).

---

## 6. Working with Components

### Component location

Shared components live in `components/`. Page-specific components may live co-located in their `app/` subfolder.

### Server vs. Client Components

| Use case | Component type |
|---|---|
| Static content, data fetching, SEO | Server Component (default — no directive needed) |
| Forms, event listeners, useState, useEffect, browser APIs | Client Component — add `"use client"` as the first line |

```tsx
// Client component example
"use client"

import { useState } from 'react'

export function ToggleMenu() {
  const [open, setOpen] = useState(false)
  // ...
}
```

### Creating a new component

1. Create the file in `components/`:

```tsx
// components/FeatureCard.tsx
interface FeatureCardProps {
  title: string
  description: string
  icon: React.ReactNode
}

export function FeatureCard({ title, description, icon }: FeatureCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 p-6">
      <div className="mb-4">{icon}</div>
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      <p className="mt-2 text-gray-600">{description}</p>
    </div>
  )
}
```

2. Import and use it in any page or component:

```tsx
import { FeatureCard } from '@/components/FeatureCard'
```

---

## 7. Styling & Design Tokens

### Where tokens are defined

Brand colours, fonts, and spacing extensions are in `tailwind.config.ts`:

```ts
// tailwind.config.ts (excerpt)
theme: {
  extend: {
    colors: {
      brand: {
        primary: '#1A56DB',    // main CTA blue
        secondary: '#1E429F',  // hover / dark variant
        accent: '#F3F4F6',     // light backgrounds
      },
    },
    fontFamily: {
      sans: ['Inter', ...defaultTheme.fontFamily.sans],
    },
  },
}
```

### Updating brand colours

Change the hex values in `tailwind.config.ts`. All components using `bg-brand-primary`, `text-brand-primary`, etc., update automatically on the next build.

> **Do not hardcode hex values in component files.** Use the named tokens so changes propagate everywhere.

### Adding a new token

Add it under `theme.extend` in `tailwind.config.ts`, then use the generated class name in your components.

---

## 8. Email / Contact Form

### How it works

1. User submits the contact form in `app/contact/page.tsx` (via `ContactForm.tsx`).
2. The form calls `POST /api/contact`.
3. `app/api/contact/route.ts` validates the payload with Zod, then calls Resend.
4. Resend delivers the email to `CONTACT_TO_EMAIL`.

### Changing the recipient email

Update `CONTACT_TO_EMAIL` in your environment variables (see Section 3). No code change needed.

### Changing the sender address

1. Verify the new domain or email address in your [Resend dashboard](https://resend.com/domains).
2. Update `CONTACT_FROM_EMAIL` in your environment variables.

### Updating the email template

The HTML email template is in `app/api/contact/route.ts` inside the `sendEmail` call. Look for the `html` property — it's a tagged template string you can edit directly:

```ts
html: `
  <h2>New enquiry from ${name}</h2>
  <p><strong>Email:</strong> ${email}</p>
  ...
`
```

### Adding a new form field

1. Add the field to the Zod schema in `lib/schemas/contact.ts`.
2. Add the input to `ContactForm.tsx`.
3. Add the field to the email template in `route.ts`.

### Testing locally

Set `RESEND_API_KEY` in `.env.local` to your real key. Resend has a free tier (100 emails/day) sufficient for testing. Submissions will deliver to the real `CONTACT_TO_EMAIL` address.

---

## 9. SEO & Metadata

### Per-page metadata

Each page exports a `metadata` object (static) or a `generateMetadata` function (dynamic). This is the Next.js 14 App Router pattern — no `<Head>` tags needed.

```tsx
// Static metadata (most pages)
export const metadata: Metadata = {
  title: 'Pricing | YourCompany',
  description: 'Simple, transparent pricing for teams of all sizes.',
  openGraph: {
    title: 'Pricing | YourCompany',
    description: 'Simple, transparent pricing for teams of all sizes.',
    images: [{ url: `${process.env.NEXT_PUBLIC_SITE_URL}/og/pricing.png` }],
  },
}
```

### Root layout metadata

Default metadata (used when a page doesn't override) is in `app/layout.tsx`. Update this for site-wide defaults like the brand name and base OG image.

### JSON-LD structured data

Organisation and WebSite schema live in `app/page.tsx` (homepage). If you need structured data on additional pages (e.g., FAQ schema), add a `<script type="application/ld+json">` tag as a Next.js `Script` component or inline in the page component.

### Open Graph images

OG images are static files in `public/og/`. To update:
1. Create a new image (1200×630px recommended).
2. Drop it in `public/og/`.
3. Reference it in the page's `metadata.openGraph.images` array.

---

## 10. Sitemap & robots.txt

Both are auto-generated on every production build via `next-sitemap`.

### Configuration

Edit `next-sitemap.config.js` at the project root:

```js
/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL,
  generateRobotsTxt: true,
  exclude: ['/api/*', '/admin/*'],   // paths to exclude
}
```

### Excluding a page from the sitemap

Add the path to the `exclude` array in `next-sitemap.config.js`, or add this export to the page file:

```tsx
export const dynamic = 'force-dynamic'  // one approach
// OR add to next-sitemap exclude list — simpler and more explicit
```

### Submitting the sitemap to Google

1. Go to [Google Search Console](https://search.google.com/search-console).
2. Select your property.
3. Sitemaps → Add a new sitemap → enter `sitemap.xml`.
4. Google will crawl it within a few days.

---

## 11. Deploying to Vercel

### Automatic deployments (normal workflow)

| Git action | Vercel action |
|---|---|
| Push to `main` | Production deployment at your custom domain |
| Open a pull request | Preview deployment at a unique URL (e.g., `project-abc123.vercel.app`) |
| Push to a feature branch | Preview deployment |

**Standard workflow:**
```bash
git checkout -b feature/new-page
# make changes
git add .
git commit -m "Add new pricing page"
git push origin feature/new-page
# → Vercel creates a preview URL — share it for review
# → Merge the PR to trigger production deploy
```

### Manual deploy (if needed)

```bash
# Install Vercel CLI (one-time)
npm install -g vercel

# Deploy to preview
vercel

# Deploy to production
vercel --prod
```

### Checking deployment status

- Vercel Dashboard → your project → Deployments tab.
- Each deployment shows build logs, errors, and the live URL.

### Rollback a deployment

In the Vercel Dashboard → Deployments → click on any previous deployment → **Promote to Production**. Takes effect immediately with no rebuild.

---

## 12. Custom Domain & DNS

### Domain is already configured

If the domain is live, no action needed. DNS changes can take up to 48 hours to propagate globally.

### Adding or changing the domain

1. **Vercel Dashboard** → Project → Settings → Domains.
2. Add your domain (e.g., `yourdomain.com` and `www.yourdomain.com`).
3. Vercel shows the DNS records to add at your registrar.

### DNS records to add at your registrar

| Type | Name | Value |
|---|---|---|
| A | `@` | `76.76.21.21` (Vercel's IP — confirm in dashboard) |
| CNAME | `www` | `cname.vercel-dns.com` |

### www → apex redirect

Vercel handles this automatically when both `www.yourdomain.com` and `yourdomain.com` are added to the project. Set one as the primary; the other redirects with a 308.

### SSL / HTTPS

Vercel provisions SSL certificates automatically via Let's Encrypt. No action required. Certificates auto-renew before expiry.

---

## 13. Post-Deploy Checklist

Run this after every significant deploy or content change:

**Functionality**
- [ ] Contact form submits and email arrives in inbox
- [ ] All nav links work on desktop and mobile
- [ ] Mobile menu opens, closes, and closes on route change
- [ ] No console errors in browser devtools
- [ ] No broken images

**SEO**
- [ ] `<title>` and `<meta description>` are correct on all new pages
- [ ] OG tags render correctly — test with [opengraph.xyz](https://www.opengraph.xyz)
- [ ] `/sitemap.xml` is accessible and up to date
- [ ] `/robots.txt` is accessible

**Performance**
- [ ] Run Lighthouse on the homepage (Chrome DevTools → Lighthouse tab)
  - Performance ≥ 80 (mobile), ≥ 90 (desktop)
  - SEO ≥ 90
  - Accessibility ≥ 90
- [ ] LCP < 2.5s on simulated 4G

**Cross-browser / device**
- [ ] Test on iPhone Safari (iOS 16+)
- [ ] Test on Chrome Android
- [ ] Test on latest Chrome, Firefox, and Safari on desktop

---

## 14. Troubleshooting

### Build fails on Vercel but works locally

Most common causes:
1. **Missing environment variable** — check Vercel dashboard; env vars set only in `.env.local` are not available on Vercel.
2. **TypeScript error** — run `npm run build` locally; the error will show in the terminal.
3. **Import case mismatch** — macOS is case-insensitive, Linux (Vercel) is not. `import Foo from './foo'` and `import Foo from './Foo'` behave differently.

### Contact form returns 500 error

1. Check `RESEND_API_KEY` is set in Vercel environment variables.
2. Check `CONTACT_FROM_EMAIL` is a verified sender in your Resend dashboard.
3. Check Vercel Function Logs: Dashboard → Deployments → [latest] → Functions → `/api/contact`.

### Sitemap not updating

The sitemap is generated at **build time**. It updates automatically on every Vercel deployment. If it's stale, trigger a redeploy:

```bash
vercel --prod   # or push an empty commit
```

### Page not showing in Google Search

1. Confirm the page is not in the `exclude` list in `next-sitemap.config.js`.
2. Confirm `robots.txt` is not blocking the page.
3. Use Google Search Console → URL Inspection → request indexing for the specific URL.
4. Allow 1–2 weeks for Google to crawl and index new pages.

### Fonts loading slowly or causing layout shift

Ensure fonts are loaded via `next/font`, not via a `<link>` tag or `@import` in CSS:

```tsx
// app/layout.tsx
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'], display: 'swap' })

export default function RootLayout({ children }) {
  return <html lang="en" className={inter.className}>{children}</html>
}
```

---

## Support & Contacts

| Topic | Contact |
|---|---|
| Codebase questions | Developer who completed the launch |
| Resend / email delivery | [resend.com/support](https://resend.com/support) |
| Vercel platform issues | [vercel.com/support](https://vercel.com/support) |
| DNS / domain | Your domain registrar's support |
| Google Search Console | [search.google.com/search-console/about](https://search.google.com/search-console/about) |