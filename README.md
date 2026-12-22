# Thrivvrs Frontend (`www.thrivvrs.com`)

Clarity-driven consulting and innovation web platform for **Thrivvrs**, built with **Next.js 16 (App Router + Turbopack)**, **React 19**, **Tailwind CSS v4**, **Sanity CMS v7**, **React Hook Form + Zod**, **Google Tag Manager / GA4**, and **Playwright E2E tests**.

---

## Tech Stack

- **Framework:** Next.js `16.5.3` (App Router, Cache Components, Partial Prefetching, Turbopack)
- **UI & Styling:** React `19.3.1`, Tailwind CSS `4.3`, `class-variance-authority`, `framer-motion`, `lucide-react`
- **CMS:** Sanity (`next-sanity`, `@sanity/image-url`, `@portabletext/react`) — connected to Sanity Studio (`https://thrivvrs-cms.sanity.studio/`, project `k37ih5sn`, dataset `production`)
- **Forms & Delivery:** `react-hook-form`, `zod`, `@hookform/resolvers`, Google reCAPTCHA v3, Mailchimp Marketing API v3, Resend
- **Analytics & Consent:** Google Tag Manager (`GTM-NLVNCPS8`), Google Analytics 4 (`G-8GWD2YMS8Z`), Google Consent Mode v2 cookie banner
- **Testing & CI:** Playwright E2E (`@playwright/test`) + GitHub Actions workflow (`.github/workflows/e2e.yml`)

---

## Architecture & Engineering Rules

- **Zero `useEffect`:** All state derivation, `localStorage` subscriptions (`useSyncExternalStore`), DOM interactions, and side effects avoid `useEffect`.
- **Canonical Tailwind CSS v4:** Uses canonical utilities (`border-15`, `max-w-350`, `rounded-md`, theme tokens in `app/globals.css`).
- **Reusable Component Pattern:**
  - `app/(group)/<slug>/page.tsx` — thin route files exporting `metadata` via `lib/seo.ts`
  - `components/common/` — shared, prop-driven sections (`PageHeroSection`, `CtaBannerSection`, `FeatureSplitSection`, `PathCardsSection`, `CardsGridSection`, `ValuesCarouselSection`, `ProcessCardsSection`, `TestimonialSection`, `TestimonialsGridSection`, `FaqSection`, `ResourceTiersHeroSection`, `ResourceDownloadGridSection`, `ContactChannelsSection`, `LegalDocumentSection`, `BlogListingSection`, `PortableTextRenderer`, `CookieBanner`, `CtaLink`, `typography.tsx`)
  - `components/forms/` — all React Hook Form + Zod forms (`schemas.ts`, `formStatusOverlay.tsx`, `footerNewsletterForm.tsx`, `newsletterForm.tsx`, `resourceUnlockForm.tsx`, `giftOfGrowthClaimForm.tsx`)
  - `components/pages/` — page compositions
  - `constant/` — structured page copies and navigation menus (`siteMenu.ts`, `pageCopies.ts`, `aiStudioCopies.ts`, `careerCopies.ts`, `legalCopies.ts`, `campaignAndBlogCopies.ts`)
  - `lib/` — Sanity client/queries/fetchers (`lib/sanity/`), SEO metadata builder (`lib/seo.ts`), GA4/GTM/consent utilities (`lib/analytics/`), and form integrations (`lib/forms/`)

---

## Active Routes

| Group | Route | Description |
| :--- | :--- | :--- |
| Root | `/` | Home page |
| `(marketing)` | `/about-thrivvrs-2` | About Thrivvrs (Mission, Vision, Values Carousel, Two Practices) |
| `(marketing)` | `/contact-thrivvrs` | Contact channels & discovery call links |
| `(marketing)` | `/ai-innovation-studio` | AI Innovation Studio overview |
| `(marketing)` | `/how-we-work-ai-innovation-studio` | Principles, Engagement Flow, Differentiators |
| `(marketing)` | `/solution-ai-innovation-studio` | Applied AI solutions & partnerships |
| `(marketing)` | `/career-and-personal-branding-consultation` | Programs, Services, Packages, Resources, FAQs |
| `(marketing)` | `/newsletter` | Newsletter subscription page |
| `(marketing)` | `/gift-of-growth` | Interactive 2027 Growth Gift unwrap & claim form |
| `(programs)` | `/responsible-ai-and-digital-inclusion-program` | Public benefit program overview & FAQs |
| `(resources)` | `/resources-ai-innovation-studio` | Free, Paid, and Learning Path resource tiers |
| `(resources)` | `/free-resources-practical-tools-to-support-your-career` | Cookie-gated & newsletter-gated free PDF library (Sanity-backed) |
| `(resources)` | `/blog` & `/blog/[slug]` | Sanity-backed Blogs & Articles listing + detail pages |
| `(legal)` | `/privacy-policy` | Site Privacy Policy |
| `(legal)` | `/gift-of-growth-privacy` | 2027 Growth Gift Privacy Notice |
| System | `/robots.txt`, `/sitemap.xml`, `/_not-found` | SEO crawl metadata & branded 404 page |
| API | `POST /api/forms/submit` | Unified Zod-validated reCAPTCHA + Mailchimp + Resend handler |

Legacy January 2026 WordPress slugs (`/thrivvrs`, `/about-thrivvrs`, `/what-we-do`, `/programs`, `/solutions`, `/resources`, `/discovery-call`, `/get-involved-in-the-program`) permanently 301-redirect in `next.config.ts`.

---

## Environment Variables

Copy `.env.example` to `.env.local` and configure:

```env
# Sanity CMS
NEXT_PUBLIC_SANITY_PROJECT_ID=k37ih5sn
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-01-01

# Google Analytics 4 & Google Tag Manager
# Set NEXT_PUBLIC_GTM_ID when using GTM (leave NEXT_PUBLIC_GA_MEASUREMENT_ID blank to avoid double pageviews)
NEXT_PUBLIC_GA_MEASUREMENT_ID=
NEXT_PUBLIC_GTM_ID=GTM-NLVNCPS8

# Google reCAPTCHA v3
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=
RECAPTCHA_SECRET_KEY=

# Mailchimp (server prefix auto-extracts from the key suffix after "-" if omitted)
MAILCHIMP_API_KEY=
MAILCHIMP_AUDIENCE_ID=
MAILCHIMP_SERVER_PREFIX=

# Resend
RESEND_API_KEY=
RESEND_FROM_EMAIL=Thrivvrs <noreply@thrivvrs.com>
RESEND_TEAM_EMAIL=hello@thrivvrs.com
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server (http://localhost:3000)
npm run dev

# Lint and production build
npm run lint
npm run build
npm run start
```

---

## Analytics & Consent Tracking

- **GTM Container:** `GTM-NLVNCPS8` (export template saved at `analytics/thrivvrs-gtm-import.json`)
- **GA4 Property:** `www.thrivvrs.com` (`G-8GWD2YMS8Z`)
- **Tracked Events:** `free_resource_download`, `file_download`, `free_resource_click`, `paid_resource_click`, `select_item`, `generate_lead`
- **Custom Dimensions:** `resource_title`, `access_tier`, `source_location`
- **Cookie Consent Gate:** Users must accept cookies before unlocking and downloading free resources on `/free-resources-practical-tools-to-support-your-career`. Preferences persist in `localStorage` and update Google Consent Mode v2.

---

## End-to-End Testing (Playwright) & CI

```bash
# Run headless E2E suite
npm run test:e2e

# Open interactive Playwright UI
npm run test:e2e:ui

# Run E2E against a deployed preview or production URL
PLAYWRIGHT_BASE_URL=https://www.thrivvrs.com npm run test:e2e
```

GitHub Actions (`.github/workflows/e2e.yml`) automatically runs ESLint and the full Playwright E2E suite on every **push**, **pull request**, and **successful deployment (`deployment_status`)**, uploading the Playwright HTML report as an artifact.

---

## Sanity Studio (`../AI-Trends-CMS`)

The companion Sanity Studio lives in `../AI-Trends-CMS` and is deployed at **https://thrivvrs-cms.sanity.studio/**:

```bash
cd ../AI-Trends-CMS
npm install
npm run dev     # Local Studio at http://localhost:3333
npm run deploy  # Deploy schema & Studio updates
```
