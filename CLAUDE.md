# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**OmniLink** is a staffing and recruitment agency website built with **Next.js 16 (App Router)** and **Tailwind CSS v4**. It has two routes: a Home page (`/`) and a Contact page (`/contact`).

## Commands

```bash
npm run dev      # Start dev server at http://localhost:3000
npm run build    # Production build (also runs type-check via tsc)
npm run start    # Serve the production build
npm run lint     # ESLint
```

Run a specific file's TypeScript check:
```bash
npx tsc --noEmit
```

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 16 with App Router |
| Styling | Tailwind CSS v4 (no `tailwind.config.ts` — configured via `@theme inline` in `globals.css`) |
| Icons | `lucide-react` v1 — **social icons (Facebook, Twitter, Linkedin, Instagram) were removed in v1**; use inline SVGs instead |
| Font | Inter from Google Fonts, imported at the top of `globals.css` before `@import "tailwindcss"` |
| Language | TypeScript |

## Architecture

```
app/
  layout.tsx          # Root layout — metadata, body wrapper (no font imports here)
  globals.css         # Google Fonts @import FIRST, then @import "tailwindcss", then @theme inline
  page.tsx            # Home page — composes all section components
  contact/
    page.tsx          # Contact page — breadcrumb, ContactForm, map placeholder, Newsletter, Footer

components/
  Navbar.tsx          # "use client" — sticky nav with mobile hamburger, orange "Get Started" CTA
  Hero.tsx            # Hero section + logo strip (dark background)
  Stats.tsx           # Stat cards + "Why Choose Us" copy (combined section)
  Services.tsx        # 6-card services grid
  Jobs.tsx            # 4-card open positions grid
  Team.tsx            # 3-card team members
  Blog.tsx            # 3-card blog posts
  Newsletter.tsx      # "use client" — email subscribe with success state
  ContactForm.tsx     # "use client" — contact form with loading/success states
  Footer.tsx          # 4-column footer with inline SVG social icons
```

## Design System

- **Primary color**: `orange-500` (`#F97316`) / hover: `orange-600`
- **Background alt**: `#F8F9FA` (section alternation — used on Hero, Services, Blog)
- **Dark (footer/nav logo strip)**: `gray-900`
- **Text**: `gray-900` headings, `gray-500` body
- **Border radius**: `rounded-md` for buttons/inputs, `rounded-xl`/`rounded-2xl` for cards
- **Section badges**: `bg-orange-100 text-orange-600 px-4 py-1.5 rounded-full text-sm font-medium`
- **CTA button pattern**: `bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-md transition-colors duration-150`
- **Outline button**: `border-2 border-gray-900 hover:bg-gray-900 hover:text-white`

## Key Conventions

- **Tailwind v4 CSS import order is strict**: `@import url(google-fonts)` → `@import "tailwindcss"` → `@theme inline {}` — reversing this order causes a build warning/error.
- **`"use client"` boundary**: Only interactive components (`Navbar`, `Newsletter`, `ContactForm`) use it. All others are Server Components.
- **No external image dependencies**: Placeholder visuals are inline SVGs to keep the project self-contained.
- **Accessible forms**: All inputs use `<label>` with `for`/`id` pairing, required fields marked with `aria-hidden` asterisks, and `autoComplete` attributes set.
- **Section IDs for anchor nav**: `#about`, `#services`, `#jobs`, `#blog`, `#team` on section elements (for Navbar hash links).
