<p align="center">
  <img src="public/logo.png" alt="DigiVector Hub" width="120" />
</p>

<h1 align="center">DigiVector Hub</h1>

<p align="center">
  <strong>Professional embroidery digitizing, vector art conversion & custom patches — USA-based studio with 24-hour turnaround.</strong>
</p>

<p align="center">
  <a href="https://nextjs.org"><img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" /></a>
  <a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" /></a>
  <a href="https://tailwindcss.com"><img src="https://img.shields.io/badge/Tailwind-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" /></a>
  <a href="https://react.dev"><img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" /></a>
</p>

<p align="center">
  Fremont, CA · 24h Turnaround · Free Revisions · All Machine Formats
</p>

---

## Overview

Marketing website for **DigiVector Hub** — a full-service digitizing studio offering embroidery file conversion, hand-traced vector artwork, and custom patch production (physical + digitized files).

Built with **Next.js App Router**, fully responsive, with live quote/contact forms powered by **Resend**.

---

## Features

| Feature | Details |
|---------|---------|
| **Embroidery Digitizing** | Portfolio gallery, process steps, machine formats (DST, PES, EXP, JEF, VP3, XXX, HUS) |
| **Vector Art Conversion** | Scroll marquee gallery, inline quote form, format delivery (AI, EPS, SVG, PDF) |
| **Custom Patches** | Flip-card gallery, patch types, backing options, physical + digital delivery |
| **Pricing** | Transparent embroidery & vector tiers with trust notes |
| **Contact & Quotes** | 3 wired forms — Home, Contact page, Vector Art — with file upload (10 MB) |
| **Blog** | Educational content on embroidery digitizing careers |
| **Centralized data** | Shared stats, pricing, FAQs, and business info across all pages |

---

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, services, trust section, quote form |
| `/about` | Company story, values, timeline, stats |
| `/embroidery-digitizing` | Service page + gallery + FAQs |
| `/vector-art` | Service page + gallery + quote form + FAQs |
| `/patches` | Service page + flip-card gallery + FAQs |
| `/pricing` | Embroidery & vector pricing tables |
| `/blogs` | Blog article |
| `/contact-us` | Full contact form + business info |
| `/api/contact` | Resend email API for all forms |

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4 + component-scoped CSS
- **Email:** Resend API
- **Animation:** Framer Motion, CSS animations, Intersection Observer reveals

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Install & run

```bash
git clone https://github.com/Fiza-Nazz/digivectorhub-website.git
cd digivectorhub-website
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npm start
```

---

## Environment Variables

Create `.env.local` in the project root:

```env
RESEND_API_KEY=re_xxxxxxxxxxxx
RESEND_FROM_EMAIL=DigiVector Hub <noreply@yourdomain.com>
CONTACT_TO_EMAIL=support@digivectorhub.us
```

| Variable | Required | Description |
|----------|----------|-------------|
| `RESEND_API_KEY` | Yes | Resend API key for sending form emails |
| `RESEND_FROM_EMAIL` | No | Verified sender address (defaults to Resend sandbox) |
| `CONTACT_TO_EMAIL` | No | Inbox for form submissions (defaults to support email) |

---

## Project Structure

```
app/
├── api/contact/          # Resend email handler
├── components/           # Home, Navbar, Footer, Services, FAQs, etc.
├── lib/
│   ├── site-data.ts      # Business info & canonical stats
│   ├── pricing.ts        # Pricing tiers & ranges
│   ├── faqs.ts           # Shared FAQ content
│   └── submit-contact.ts # Client-side form submission
├── embroidery-digitizing/
├── vector-art/
├── patches/
├── pricing/
├── contact-us/
├── about/
└── blogs/
public/                   # Logo, gallery images, assets
```

---

## Business Info (Site Content)

| | |
|---|---|
| **Studio** | DigiVector Hub |
| **Location** | Fremont, California, USA |
| **Phone** | (510) 836-6100 |
| **Email** | support@digivectorhub.us |
| **Turnaround** | 24 hours standard |
| **Embroidery from** | $1 / 1,000 stitches |
| **Vector art from** | $10 flat rate |

---

## Deploy

Recommended: **[Vercel](https://vercel.com)** — native Next.js support.

1. Push repo to GitHub
2. Import project in Vercel
3. Add environment variables from `.env.local`
4. Deploy

---

## License

Private — © DigiVector Hub. All rights reserved.

<p align="center">
  <sub>Built with precision — stitch-perfect digitizing, vector-sharp artwork.</sub>
</p>
