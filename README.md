<p align="center">
  <img src="public/logo.png" alt="DigiVector Hub Logo" width="140" />
</p>

<h1 align="center">DigiVector Hub — Official Website</h1>

<p align="center">
  <strong>Professional embroidery digitizing · vector art conversion · custom patches</strong><br/>
  USA-based studio · 24-hour turnaround · free revisions · all machine formats
</p>

<p align="center">
  <a href="https://nextjs.org"><img src="https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js 16" /></a>
  <a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" /></a>
  <a href="https://tailwindcss.com"><img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" /></a>
  <a href="https://react.dev"><img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=000" alt="React 19" /></a>
  <a href="https://resend.com"><img src="https://img.shields.io/badge/Resend-Email-000000?style=for-the-badge&logo=resend&logoColor=white" alt="Resend" /></a>
</p>

<p align="center">
  <a href="https://github.com/Fiza-Nazz/digivectorhub-official-site"><strong>View Repository</strong></a>
  &nbsp;·&nbsp;
  <a href="#getting-started">Quick Start</a>
  &nbsp;·&nbsp;
  <a href="#pages--routes">Pages</a>
  &nbsp;·&nbsp;
  <a href="#environment-variables">Env Setup</a>
</p>

---

## Table of Contents

- [About the Project](#about-the-project)
- [Live Features](#live-features)
- [Services Offered](#services-offered)
- [Pages & Routes](#pages--routes)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Project Structure](#project-structure)
- [Contact Forms](#contact-forms)
- [Pricing (Site Content)](#pricing-site-content)
- [Business Information](#business-information)
- [Deploy to Production](#deploy-to-production)
- [Scripts](#scripts)
- [License](#license)

---

## About the Project

This repository contains the **complete official marketing website** for **DigiVector Hub** — a Fremont, California–based digitizing studio serving apparel brands, embroidery shops, sports teams, and promotional companies across the USA.

The site is built as a modern, fully responsive **Next.js 16** application with:

- Rich service landing pages with real portfolio galleries
- Transparent pricing tables
- Centralized business data (stats, FAQs, contact info)
- Live quote & contact forms with file upload and **Resend** email delivery
- SEO-friendly metadata and clean App Router architecture

> **Repository:** [github.com/Fiza-Nazz/digivectorhub-official-site](https://github.com/Fiza-Nazz/digivectorhub-official-site)

---

## Live Features

| Feature | Description |
|---------|-------------|
| 🧵 **Embroidery Digitizing** | Gallery lightbox, digitizing process, machine format list, service FAQs |
| 🎨 **Vector Art Conversion** | 3D scroll marquee gallery, inline quote form, vector FAQs |
| 🏷️ **Custom Patches** | Interactive flip-card gallery, patch types, backing options, physical + digital delivery |
| 💰 **Pricing Page** | Embroidery stitch tiers + vector complexity tiers with tabbed UI |
| 📬 **Contact & Quotes** | Three fully wired forms with validation, file upload (10 MB), and email API |
| 📰 **Blog** | Long-form educational article on becoming an embroidery digitizer |
| 📊 **Trust Section** | Real studio stats — 2,000+ designs, 98% satisfaction, 500+ clients, 24h turnaround |
| 📱 **Responsive Design** | Mobile, tablet, and desktop breakpoints across all pages |
| ♿ **Accessibility** | Skip links, ARIA labels, keyboard-friendly navigation |

---

## Services Offered

### Embroidery Digitizing
- Logo, patch, photo-stitch & bulk digitizing
- Formats: **DST, PES, EXP, JEF, VP3, XXX, HUS** (+ AI/EPS source)
- Test-stitch validation before delivery
- Starting at **$1 per 1,000 stitches**

### Vector Art Conversion
- Hand-traced, layered vector files for print, signage & embroidery
- Formats: **AI, EPS, SVG, PDF** (CDR, DXF on request)
- Starting at **$10 flat rate** (complexity-based tiers up to $35)

### Custom Patches
- **Physical patches:** embroidered, woven, PVC, chenille
- **Digitized patch files** for in-house production
- Backing: iron-on, Velcro, sew-on, adhesive, pin, magnetic
- Custom quote based on type, size, quantity & backing

---

## Pages & Routes

| Route | Page | Key Sections |
|-------|------|--------------|
| `/` | **Home** | Hero, animated stats, services grid, trust pillars, quote form |
| `/about` | **About Us** | Values, timeline, animated counters, studio story |
| `/embroidery-digitizing` | **Embroidery** | Hero stats, 11-image gallery + lightbox, process, services, FAQs |
| `/vector-art` | **Vector Art** | Parallax hero, scroll marquee gallery, quote form, FAQs |
| `/patches` | **Custom Patches** | Flip-card gallery, patch types, backing options, process, FAQs |
| `/pricing` | **Pricing** | Embroidery & vector pricing cards, stitch table, good-to-know notes |
| `/blogs` | **Blog** | Career guide — how to become an embroidery digitizer |
| `/contact-us` | **Contact** | Full contact form, business info, map-style layout |
| `/api/contact` | **API** | POST endpoint — Resend email with HTML template + attachments |

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | [Next.js 16](https://nextjs.org) — App Router, Turbopack |
| Language | [TypeScript 5](https://www.typescriptlang.org) |
| UI | [React 19](https://react.dev) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) + scoped component CSS |
| Email | [Resend](https://resend.com) — transactional form emails |
| Animation | Framer Motion, CSS keyframes, Intersection Observer |
| Fonts | Geist, Inter, Anton, Cormorant Garamond, Playfair Display (per page) |
| Deployment | Optimized for [Vercel](https://vercel.com) |

---

## Getting Started

### Prerequisites

- **Node.js** 20 or later
- **npm** (comes with Node.js)
- **Resend API key** (for contact forms — optional for local UI preview)

### Clone & install

```bash
git clone https://github.com/Fiza-Nazz/digivectorhub-official-site.git
cd digivectorhub-official-site
npm install
```

### Run development server

```bash
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### Production build

```bash
npm run build
npm start
```

---

## Environment Variables

Copy the example file and fill in your values:

```bash
cp .env.example .env.local
```

```env
# Required — Resend API key for form emails
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxx

# Optional — verified sender domain (use in production)
RESEND_FROM_EMAIL=DigiVector Hub <noreply@yourdomain.com>

# Optional — inbox for form submissions
CONTACT_TO_EMAIL=support@digivectorhub.us
```

| Variable | Required | Description |
|----------|:--------:|-------------|
| `RESEND_API_KEY` | ✅ | Resend API key — forms return 503 without it |
| `RESEND_FROM_EMAIL` | ❌ | Verified sender address for production |
| `CONTACT_TO_EMAIL` | ❌ | Destination inbox (defaults to support email) |

> ⚠️ Never commit `.env.local` — it is excluded via `.gitignore`.

---

## Project Structure

```
digivectorhub-official-site/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts          # Resend email API (HTML template + attachments)
│   ├── components/
│   │   ├── Home.tsx              # Landing page hero & sections
│   │   ├── Navbar.tsx            # Responsive nav + mobile drawer
│   │   ├── Footer.tsx            # Site footer + links
│   │   ├── Services.tsx          # Services grid (home)
│   │   ├── About.tsx             # About section component
│   │   ├── QuoteSection.tsx      # Home quote form
│   │   ├── Testimonials.tsx      # Trust pillars + stats
│   │   └── FaqSection.tsx        # Reusable FAQ accordion
│   ├── lib/
│   │   ├── site-data.ts          # Business info, stats, nav links
│   │   ├── pricing.ts            # Pricing tiers & ranges
│   │   ├── faqs.ts               # Shared FAQ content (all services)
│   │   └── submit-contact.ts     # Client form submission helper
│   ├── embroidery-digitizing/    # Embroidery service page
│   ├── vector-art/               # Vector art service page
│   ├── patches/                  # Custom patches page
│   ├── pricing/                  # Pricing page
│   ├── contact-us/               # Contact page
│   ├── about/                    # About page
│   ├── blogs/                    # Blog page
│   ├── layout.tsx                # Root layout (Navbar + Footer)
│   ├── page.tsx                  # Home page entry
│   └── globals.css               # Global styles
├── public/                       # Static assets (logo, gallery images)
├── .env.example                  # Environment variable template
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

---

## Contact Forms

Three forms submit to `/api/contact` via `submitContactForm()`:

| Form | Location | `formSource` label |
|------|----------|------------------|
| Home Quote | `/` → `#quote` | `Home Quote Form` |
| Contact Page | `/contact-us` | `Contact Page` |
| Vector Quote | `/vector-art` | `Vector Art Quote Form` |

**Supported fields:** name, email, phone, company, subject, budget, timeline, formats, message, file attachment (max 10 MB).

**Accepted file types:** JPG, PNG, PDF, GIF, AI, EPS, DST, PES, SVG.

---

## Pricing (Site Content)

### Embroidery Digitizing

| Tier | Price | Delivery |
|------|-------|----------|
| Starter (up to 1K stitches) | $1 / 1,000 stitches | 24h |
| Left chest / hat logo | $10 flat | 24h |
| Jacket / bag — simple | $15 flat | 24h |
| Jacket / bag — complex | $15+ quote | 24–48h |

### Vector Art

| Tier | Price | Delivery |
|------|-------|----------|
| Simple logo | $10 flat | 24h |
| Medium complexity | $15 – $20 | 24h |
| Complex artwork | $25 – $35 | 24–48h |

> All orders include **free revisions until approved**.

---

## Business Information

| | |
|---|---|
| **Business Name** | DigiVector Hub |
| **Location** | Fremont, California, USA |
| **Phone** | [+1 (913) 899-5840](tel:+19138995840) |
| **Email** | [support@digivectorhub.us](mailto:support@digivectorhub.us) |
| **Support Hours** | 24 / 7 |
| **Founded** | 2022 |
| **Designs Delivered** | 2,000+ |
| **Client Satisfaction** | 98% |
| **Happy Clients** | 500+ |
| **Standard Turnaround** | 24 hours |

---

## Deploy to Production

### Vercel (Recommended)

1. Push this repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new) and import **digivectorhub-official-site**
3. Add environment variables from `.env.local`
4. Click **Deploy**

### Other platforms

Any Node.js host that supports Next.js 16:

```bash
npm run build
npm start
```

Set the same environment variables on your hosting dashboard.

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (Turbopack) |
| `npm run build` | Create optimized production build |
| `npm start` | Run production server |
| `npm run lint` | Run ESLint |

---

## License

© **DigiVector Hub**. All rights reserved.  
This is a private commercial project — not licensed for redistribution without permission.

---

<p align="center">
  <strong>DigiVector Hub</strong><br/>
  <em>Stitch-perfect digitizing · Vector-sharp artwork · Crafted patches</em><br/><br/>
  <sub>Repository: <a href="https://github.com/Fiza-Nazz/digivectorhub-official-site">Fiza-Nazz/digivectorhub-official-site</a></sub>
</p>
