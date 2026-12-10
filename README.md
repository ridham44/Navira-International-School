# Navira International School — Website

**Learn • Explore • Achieve** · *विद्या ददाति विनयम्* — "Knowledge gives humility."

A premium, multi-page website for **Navira International School**: 22 public pages, an
admissions enquiry flow backed by a database, and a protected admin area where the
admissions office reviews enquiries. Built with Next.js 16, TypeScript, Tailwind CSS v4,
shadcn/ui, Motion and GSAP.

> **Concept build.** The school's institutional details are not yet confirmed. That covers
> board affiliation, founding year, address, phone numbers, emails, leadership names, fees,
> results and social links. None of these are invented: each is a `null` in
> [`src/config/site.ts`](src/config/site.ts) and shows on the site as *"To be announced"*.
> News items are marked **Sample**, and all photography is conceptual stock (see [CREDITS.md](CREDITS.md)).

---

## Contents

- [What's on the website](#whats-on-the-website)
- [Design system](#design-system)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Database](#database-postgresql--prisma)
- [Admin area](#admin-area-authjs)
- [Editing content](#editing-content)
- [Deployment](#deployment-vercel)
- [Before launch checklist](#before-launch-checklist)

---

## What's on the website

### Home page (`/`)

The sections appear in this order:

| # | Section | Content |
|---|---|---|
| 1 | **Navigation** | A two-tier sticky header. The utility bar carries the motto, tagline and quick links. The main bar holds the logo and primary navigation, with an **Academics mega menu** that previews each stage, plus an *Admissions* call-to-action. On mobile it becomes a full-screen animated menu. |
| 2 | **Hero** | *"Where Curiosity Becomes a Journey."* An animated orbital graphic (GSAP) with a planet travelling its path and an arch-framed student photograph. CTAs: **Explore Navira** and **Discover Admissions**. |
| 3 | **Learning Journey** | *"Every Age. Every Stage. Every Possibility."* An interactive orbit timeline of the six stages, from Pre-Toddler & Toddler to Higher Secondary. Keyboard-accessible tabs on desktop, a swipe carousel on mobile. |
| 4 | **Philosophy** | *"Education Beyond the Classroom."* Four pillars on a midnight-navy band. |
| 5 | **Campus** | Editorial tiles for classrooms, labs, library, sports and creative spaces, plus a safety and transport band. |
| 6 | **Beyond Academics** | A marquee and tile grid covering sport, arts, music, dance, robotics, coding, heritage and clubs. |
| 7 | **Life at Navira** | A scrolling moments strip with links to Events, Gallery and News. |
| 8 | **Admissions** | *"Your Child's Journey Begins Here."* The four-step process, the documents checklist, a validated **enquiry form** and FAQs. |
| 9 | **News** | Featured story and latest updates. |
| 10 | **Footer** | Dark navy footer with a closing statement, sitemap columns, contact details (TBA), the motto and a giant NAVIRA wordmark. |

### All pages

| Area | Route | What's on it |
|---|---|---|
| **About** | `/about` | The school's story, the meaning of the name and **emblem** (stylised N, orbital ring, lotus, radiant light, navy and gold), six "what sets Navira apart" commitments, and the motto. |
| | `/about/vision-mission` | Vision statement, six mission promises, and six values named in Sanskrit (*Vinaya, Jigyasa, Satya, Karuna, Utkarsh, Seva*). |
| | `/about/leadership` | Leadership philosophy and the **structure** of roles (Founder & Chairperson, Principal, Academic Director, and others). No names are published until appointments are confirmed. |
| **Academics** | `/academics` | Overview of the six stages and the school's approach to learning. |
| | `/academics/pre-toddler-toddler` | Early Years, approximately 1.5–3 years. |
| | `/academics/pre-primary` | Nursery, LKG and UKG, approximately 3–6 years. |
| | `/academics/primary` | Grades 1–5. |
| | `/academics/middle-school` | Grades 6–8. |
| | `/academics/secondary` | Grades 9–10. |
| | `/academics/higher-secondary` | Grades 11–12. |
| | *(each stage page)* | Overview, learning focus areas, teaching approach, transition to the next stage, an enquiry CTA, and previous/next stage navigation. |
| **Campus** | `/campus` | Eight facilities: classrooms, science labs, library, computer labs, sports, creative spaces, safety & security, and transport. |
| **Beyond Academics** | `/beyond-academics` | Overview of the three programmes and student clubs. |
| | `/beyond-academics/sports` | Football, cricket, athletics, basketball, yoga, chess, indoor games and traditional games. |
| | `/beyond-academics/arts-culture` | Visual arts, music, dance, theatre, heritage & languages, and festivals. |
| | `/beyond-academics/technology-innovation` | Coding, robotics, design thinking, AI & data literacy, digital citizenship, and innovation challenges. |
| **Life at Navira** | `/life` | Student experience, plus a moments gallery. |
| | `/life/events` | An indicative annual calendar (Jun–Mar) and festivals. |
| | `/life/gallery` | A filterable masonry gallery with a lightbox. |
| **Admissions** | `/admissions` | Why Navira, the **enquiry form**, stage guidance, important information and FAQs. |
| | `/admissions/process` | The four steps (Enquire, Visit & interact, Apply & submit documents, Confirmation), required documents, and age bands. |
| **News** | `/news` | The journal, with category filters (Announcement, Event, Article, Achievement). |
| | `/news/[slug]` | Six sample articles, each clearly labelled **Sample**. |
| **Contact** | `/contact` | Contact details (TBA), a **contact form** with topics, and a map placeholder. |
| **FAQs** | `/faqs` | Nine questions grouped by Admissions, Academics, Campus and Student life. |
| **Privacy** | `/privacy` | A plain-language privacy notice (draft for review). |
| **Admin** | `/admin/login`, `/admin/enquiries` | Admissions-office sign-in and a dashboard listing enquiries and contact messages. |

The site also generates `sitemap.xml`, `robots.txt` (which disallows `/admin` and `/api`),
Open Graph images and app icons, a School JSON-LD schema, branded 404 and error pages, and
per-page metadata.

---

## Design system

| Token | Hex | Use |
|---|---|---|
| Midnight | `#071B3A` | Primary dark, headings, dark sections |
| Deep Navy | `#0A1930` | Footer, deep backgrounds |
| Royal | `#1769D2` | Links, focus rings, accents |
| Cyan | `#24C9E8` | Orbital highlights |
| Gold | `#D6AE62` | Emphasis words, CTAs, sparkles |
| Ivory | `#F8FAFD` | Alternate section background |
| Slate (ink) | `#17243A` | Body text |

- **Typography:**
  - **Sora** is used for headings.
  - **Inter** is used for body text.
  - **Noto Sans Devanagari** is used for the Sanskrit motto.
  - A fluid type scale (`text-display`, `text-headline`, `text-title`, `text-lede`, `text-eyebrow`) is defined in [`globals.css`](src/app/globals.css).
- **Motifs:** orbit rings, sparkles, arch-framed photography, starfields, subtle grain and gold-gradient emphasis words.
- **Motion:**
  - Motion handles scroll reveals, split-word headline reveals, menus and the page transition.
  - GSAP (with MotionPath, DrawSVG and ScrollTrigger) drives the hero orbit.
  - All animation respects `prefers-reduced-motion`.
- **Accessibility:**
  - Semantic landmarks and a skip-to-content target.
  - Labelled forms with inline errors.
  - Keyboard-operable tabs, menus, accordions and lightbox.
  - Visible focus rings and alt text on every image.

---

## Tech stack

| Layer | Choice |
|---|---|
| Framework | **Next.js 16** (App Router, Turbopack, Cache Components / Partial Prerendering) |
| Language | **TypeScript** |
| Styling | **Tailwind CSS v4** |
| UI | **shadcn/ui** (Radix primitives) and Lucide icons |
| Animation | **Motion** and **GSAP** (`@gsap/react`) |
| Forms | React Hook Form and **Zod** (shared client and server schemas) |
| Backend | **Next.js Route Handlers** (`/api/enquiries`, `/api/contact`) with rate limiting and a honeypot |
| Database | **PostgreSQL** |
| ORM | **Prisma 7** (with the `@prisma/adapter-pg` driver adapter) |
| Authentication | **Auth.js v5** (`next-auth`), Credentials provider, JWT sessions |
| Media | `next/image` (AVIF/WebP) with a ready-to-use **Cloudinary** URL helper |
| Monitoring | **Sentry** (`@sentry/nextjs`), enabled only when a DSN is set |
| Hosting | **Vercel** |

---

## Project structure

```
prisma/
  schema.prisma            Enquiry + ContactMessage models
  migrations/              SQL migrations
src/
  app/
    (site)/                All public pages (shared header/footer layout)
    admin/                 Admin login + enquiries dashboard (Auth.js)
    api/                   enquiries, contact, auth route handlers
    globals.css            Tailwind theme, brand tokens, utilities
    sitemap.ts, robots.ts  SEO
  assets/                  Logo artwork and photography
  components/
    brand/                 Logo, orbit rings, social icons
    layout/                Header, mega menu, mobile nav, footer
    sections/home/         Home page sections
    sections/shared/       Page hero, blocks, FAQ, news, gallery, templates
    forms/                 Enquiry + contact forms
    motion/                Reveal + split-heading animation primitives
    ui/                    shadcn/ui components, CTA buttons, media frame
  config/
    site.ts                School facts, contact details, motto (central source of truth)
    navigation.ts          Main, footer and admissions navigation
  content/
    academics.ts           The six stages
    school.ts              Pillars, facilities, programmes, events, FAQs, news…
  lib/
    media.ts               Image registry + Cloudinary helper
    db.ts                  Prisma client (null when no database is configured)
    validation/            Zod schemas for the forms
    server/                Rate limiter, admin session helper
  auth.ts                  Auth.js configuration
  instrumentation*.ts      Sentry hooks
```

---

## Getting started

Requirements: **Node.js 20+** and npm.

```bash
npm install          # also runs `prisma generate`
cp .env.example .env # then fill in what you have
npm run dev          # http://localhost:3000
```

| Script | Does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | `prisma generate` and a production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Generate route types and run `tsc` |
| `npm run db:migrate` | Create or apply migrations in development |
| `npm run db:deploy` | Apply migrations in production |
| `npm run db:studio` | Browse the database with Prisma Studio |

The site runs without any environment variables. Forms still validate. In development,
submissions are logged to the terminal; in production the API returns *503* until a
database is connected.

---

## Environment variables

See [`.env.example`](.env.example).

| Variable | Required for |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap and Open Graph |
| `DATABASE_URL` | Storing enquiries and contact messages |
| `AUTH_SECRET` | Admin sessions (`npx auth secret`) |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Admin sign-in |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Optional Cloudinary delivery |
| `NEXT_PUBLIC_SENTRY_DSN`, `SENTRY_DSN` | Error monitoring |
| `SENTRY_ORG`, `SENTRY_PROJECT`, `SENTRY_AUTH_TOKEN` | Source-map upload at build time |

---

## Database (PostgreSQL + Prisma)

There are two models in [`prisma/schema.prisma`](prisma/schema.prisma):

- **Enquiry:**
  - Parent and child details, stage, academic year and message.
  - A unique reference such as `NAV-7K3Q9P`, shown to the family on success.
  - A status: `NEW`, `CONTACTED`, `VISIT_SCHEDULED`, `APPLIED` or `CLOSED`.
- **ContactMessage:** name, email, phone, topic, message and a handled flag.

```bash
# point DATABASE_URL at Postgres (Neon, Supabase, Vercel Postgres, local…)
npm run db:deploy     # apply the included migration
```

## Admin area (Auth.js)

Set `AUTH_SECRET`, `ADMIN_EMAIL` and `ADMIN_PASSWORD`, then visit **`/admin`**.

- The admissions office signs in and sees the latest enquiries and contact messages.
- Sessions are JWT-based, expire after 8 hours, and are read at request time behind
  Suspense, so public pages stay static.
- Credentials are compared in constant time.

To give individual staff their own accounts, swap the Credentials provider for Google or
Microsoft Entra, or add a Prisma adapter, in [`src/auth.ts`](src/auth.ts).

---

## Editing content

All text lives in data files, not in components:

| To change… | Edit |
|---|---|
| School name, motto, contact details, affiliation, founding year, socials | [`src/config/site.ts`](src/config/site.ts). Replacing a `null` makes the value appear across the site. |
| Menus | [`src/config/navigation.ts`](src/config/navigation.ts) |
| The six academic stages | [`src/content/academics.ts`](src/content/academics.ts) |
| Pillars, facilities, programmes, events, admissions steps, documents, FAQs, leadership roles, news | [`src/content/school.ts`](src/content/school.ts) |
| Photos | Replace files in `src/assets/images/` (keep the names), or point entries in [`src/lib/media.ts`](src/lib/media.ts) at Cloudinary with `cloudinary("public-id")`. |

When the school confirms its details, set `conceptMode: false` in `site.ts` to remove
the concept notice.

---

## Deployment (Vercel)

1. Import the repository in Vercel. The framework is detected automatically.
2. Add the environment variables above. At minimum add `NEXT_PUBLIC_SITE_URL`, `DATABASE_URL`,
   `AUTH_SECRET`, `ADMIN_EMAIL` and `ADMIN_PASSWORD`.
3. Run `npm run db:deploy` once against the production database.
4. Deploy. `npm run build` generates the Prisma client automatically.

---

## Before launch checklist

- [ ] Fill in contact details, address, affiliation and socials in `src/config/site.ts`.
- [ ] Replace stock photography with the school's own (and update `CREDITS.md`).
- [ ] Replace the sample news items in `src/content/school.ts`.
- [ ] Add leadership names and photographs once appointments are confirmed.
- [ ] Have the privacy notice reviewed.
- [ ] **Logo artwork:** the motto in the supplied logo file reads *विद्या ददाति विज्ञायम्*;
      the correct line is **विद्या ददाति विनयम्**. The website renders the motto as live
      text, so it is correct on the site, but the artwork itself should be corrected.
- [ ] Set `conceptMode: false`.

---

Photography and font credits are in [CREDITS.md](CREDITS.md).
