# OmniLink — Staffing & Recruitment Agency Website

A modern, fully responsive staffing and recruitment agency website built with **Next.js 16 (App Router)** and **Tailwind CSS v4**.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Styling | Tailwind CSS v4 |
| Icons | Lucide React v1 + inline SVGs |
| Font | Inter (Google Fonts) |
| Language | TypeScript |

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

```bash
npm run dev      # Start dev server at http://localhost:3000
npm run build    # Production build + TypeScript check
npm run start    # Serve production build
npm run lint     # Run ESLint
```

---

## Pages

### `/` — Home Page
Full-length landing page composed of the following sections (top to bottom):

| Section | Description |
|---------|-------------|
| **Navbar** | Sticky top nav with all links + orange "Get Started" CTA; collapsible hamburger on mobile |
| **Hero** | Headline, subtext, dual CTAs ("Start Your Search" / "Discover More"), floating team card, trusted-by logo strip |
| **Stats + Why Choose Us** | Three stat cards (100% Clients, 100% Team Advisors, 100+ Years Experience) + benefits checklist |
| **Services** | 6-card grid — Direct Hire, Recruitment Expertise, Temp-to-Hire, Temporary Staffing, Executive Search, Contract Staffing |
| **Job Posts** | 4 open position cards with location, type, salary range, and skill tags |
| **Team** | 3 team member cards with avatar, role, and social icon buttons |
| **Blog** | 3 article cards with category badge, date, author, excerpt, and "Read More" link |
| **Newsletter** | Email subscribe form with loading spinner and success confirmation state |
| **Footer** | 4-column dark footer — brand, quick links, company links, contact info + social icons |

### `/contact` — Contact Page
| Section | Description |
|---------|-------------|
| **Page Header** | Title + breadcrumb navigation |
| **Contact Info** | Phone and email cards with orange icon backgrounds |
| **Contact Form** | First/last name, email, phone, subject, message — with loading and success states |
| **Map** | Inline SVG office location map placeholder |
| **Newsletter + Footer** | Shared with home page |

---

## Project Structure

```
omnilink/
├── app/
│   ├── layout.tsx          # Root layout, metadata
│   ├── globals.css         # Tailwind v4 config + Inter font import
│   ├── page.tsx            # Home page
│   └── contact/
│       └── page.tsx        # Contact page
├── components/
│   ├── Navbar.tsx          # Sticky nav (client component)
│   ├── Hero.tsx            # Hero + logo strip
│   ├── Stats.tsx           # Stats cards + Why Choose Us
│   ├── Services.tsx        # Services grid
│   ├── Jobs.tsx            # Job listings grid
│   ├── Team.tsx            # Team member cards
│   ├── Blog.tsx            # Blog post cards
│   ├── Newsletter.tsx      # Email subscribe (client component)
│   ├── ContactForm.tsx     # Contact form (client component)
│   └── Footer.tsx          # Site footer
└── public/                 # Static assets
```

---

## Design System

| Token | Value |
|-------|-------|
| Primary / CTA | `#F97316` (orange-500) |
| Primary Hover | `#EA6C0A` (orange-600) |
| Background Alt | `#F8F9FA` (alternating sections) |
| Footer / Dark | `gray-900` |
| Heading Text | `gray-900` |
| Body Text | `gray-500` |
| Border Radius | `rounded-md` (inputs/buttons), `rounded-2xl` (cards) |

### Reusable Patterns

**Badge:**
```html
<span class="inline-block bg-orange-100 text-orange-600 text-sm font-medium px-4 py-1.5 rounded-full">
  Label
</span>
```

**Primary Button:**
```html
<button class="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-md transition-colors duration-150">
  CTA Text →
</button>
```

**Outline Button:**
```html
<button class="border-2 border-gray-900 hover:bg-gray-900 hover:text-white font-semibold px-6 py-3 rounded-md transition-colors duration-150">
  Secondary CTA →
</button>
```

---

## Deploy on Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

```bash
# Build for production
npm run build

# Preview production build locally
npm run start
```

The easiest way to deploy is via the [Vercel Platform](https://vercel.com/new). Connect your Git repository and Vercel will auto-detect Next.js and deploy on every push.
