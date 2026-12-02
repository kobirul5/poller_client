<div align="center">

# ⚡ Poller — Eco-Friendly Energy Solutions

**A motion-rich renewable energy web experience built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, and Motion.**

[![Next.js](https://img.shields.io/badge/Next.js-16.4.6-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3.0-149ECA?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.3.3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Motion](https://img.shields.io/badge/Motion-14.14.0-FFF312?style=flat-square&logo=framer&logoColor=black)](https://motion.dev/)
[![Bun](https://img.shields.io/badge/Bun-1.3.12-FBF0DF?style=flat-square&logo=bun&logoColor=black)](https://bun.sh/)

[Overview](#-overview) • [Engineering Highlights](#-engineering-highlights) • [Sections & Routes](#-sections--routes) • [Project Structure](#-project-structure) • [Getting Started](#-getting-started) • [Design System](#-design-system)

</div>

---

## 🌱 Overview

**Poller** is a high-contrast, interactive front-end showcase for a clean energy brand spanning solar PV, wind infrastructure, battery storage, and grid consulting. Rather than relying on heavy video embeds or third-party carousel libraries, the site pairs photographic assets with **custom-engineered SVG turbine scenes**, **`useAnimationFrame`-driven orbital and marquee physics**, **CSS radial-fillet card geometry**, and an atmospheric **404 / Coming Soon** page illuminated by a swinging pendulum lamp.

---

## ✨ Engineering Highlights

### 1. Multi-Layered Animated SVG Wind Turbines
Three bespoke SVG turbine scenes adapt to light, dark, and brand-accent surfaces without video overhead:
- **Hero Landscape (`HeroTurbineBackground.tsx`)**: Four-layer depth stack combining a sky backdrop (`hero-hills-sky.jpg`), three distance-scaled turbines rotating at staggered speeds (`15s`, `13s`, `10.5s`) with gradient-shaded towers/nacelles, a foreground hill cutout (`hero-hills-foreground.png`) for natural occlusion, and a contrast vignette.
- **Studio-Lit Services Turbine (`ServicesTurbineVisual.tsx`)**: High-contrast metallic SVG turbine (`9.5s` rotation) lit by a radial studio rim backlight that fades smoothly into `#08080a`.
- **CTA Banner Turbine (`CtaTurbineVisual.tsx`)**: 3/4-angled white SVG turbine (`11s` rotation) with an `feDropShadow` filter over a soft white halo on the `#bcf527` banner.
- **Zero-Wobble Rotor Math**: Each rotor embeds an invisible symmetric bounding circle (`fillOpacity={0}`) paired with `transformBox: "fill-box"` and `transformOrigin: "center"` so blades spin cleanly around `(0, 0)`.

### 2. Scroll-Choreographed Orbital Gallery (`AboutSection.tsx` & `aboutOrbitData.ts`)
- Triggers on scroll via `useInView` (`once: true, amount: 0.22`): central typography scales up (`0.45 → 1`), then 7 energy cards expand outward at `760ms` into a circular orbit (`1720ms`).
- Driven by `useAnimationFrame` (`12°/s`) with smooth hover deceleration (`3.5°/s`) and counter-rotation (`useTransform(orbitAngle, (a) => -a)`) so every photo stays upright while orbiting.
- Dynamically recalculates `orbitRadius`, `initialClusterRadius`, `cardSize`, and initial offsets across 5 responsive viewport breakpoints (`<640px`, `<768px`, `<1024px`, `<1280px`, `≥1280px`).

### 3. Physics-Smoothed Infinite Marquee (`TestimonialsSection.tsx`)
- Measures card strip width dynamically with `ResizeObserver` and drives seamless right-to-left scrolling (`48px/s`) via `useAnimationFrame`.
- Decelerates smoothly to `0px/s` on pointer hover using exponential damping, without CSS keyframe jumps.

### 4. Inverted Corner-Cutout Cards (`ProjectCard.tsx`)
- Renders a `60px × 60px` bottom-right cutout pocket with two `18px` `radial-gradient` convex fillets bridging the image borders smoothly into a floating `#c6f436` action button.

### 5. Volumetric Pendulum 404 / Coming Soon (`not-found.tsx`)
- A metallic SVG cone lamp swings on a `6.6s` sinusoidal CSS pendulum (`@keyframes lamp-pendulum` in `src/app/globals.css`), casting a Gaussian-blurred volumetric light cone (`mixBlendMode: "screen"`) over a `"COMING SOON"` display header, live 1-second countdown timer, waitlist form, and social proof stack.

### 6. Motion Accessibility
- Every continuous animation—hero/services/CTA rotors, about orbit, testimonial marquee, and the 404 hanging lamp—checks `useReducedMotion()` or `@media (prefers-reduced-motion: reduce)`, gracefully pausing or falling back to native horizontal scrolling.

---

## 🧭 Sections & Routes

### Homepage (`/`) — `src/app/page.tsx`

| Order | Section / Anchor | Component | Key Highlights |
| :---: | --- | --- | --- |
| — | Fixed Header | `Navbar` / `NavbarActions` | Scroll-reactive glassmorphism pill bar, desktop pill nav, search button, `#c0f339` CTA, animated mobile drawer |
| 1 | `#hero` | `HeroSection` | 4-layer spinning wind turbine landscape, `"New Technology 2026"` badge, `254M+ kWh` glass metric card, scroll cue |
| 2 | `#about` | `AboutSection` | Responsive 7-card orbital ring with hover slow-down, counter-rotating cards, `"Explore More"` CTA |
| 3 | Advantages | `FeaturesGridSection` | 3-column Bento grid (*Wind Energy 24/7*, *Certified Green Solutions*, *Community & Partnership*, *Solar Installation*) |
| 4 | `#services` | `ServicesSection` | Dark `#08080a` split view with studio-lit SVG turbine & 5 capability rows (*Solar PV*, *Wind Maintenance*, *Consulting*, *Storage*, *Clean Transition*) |
| 5 | `#projects` | `ProjectsSection` | 3 portfolio cards (*45 MW* Solar, *120 MW* Wind Park, *85 MW* Hybrid Grid) with inverted corner-cutout action pockets |
| 6 | Client Voices | `TestimonialsSection` | `4.9/5` (`1,200+ reviews`) badge + infinite horizontal marquee of 5 company review cards |
| 7 | `#blog` | `BlogSection` | 3-column article grid with category pills, publish dates, and read times |
| 8 | `#contact` | `CtaSection` | High-contrast `#bcf527` solar conversion banner with angled white spinning turbine & `"View All Work"` CTA |
| — | Footer | `Footer` / `FooterLinks` | Client-side newsletter signup with confirmation state, 4-column link directory, contact bar, dark sub-footer |

### Fallback Route (`/*`) — `src/app/not-found.tsx`

| Route | Component | Key Highlights |
| --- | --- | --- |
| Any unmatched URL | `NotFoundPage` | Shared `Navbar`, `HangingLamp` volumetric pendulum, `ComingSoonMessage`, live `CountdownTimer`, `WaitlistForm`, `SocialProof`, `ReturnHomeLink` |

---

## 📁 Project Structure

```text
├── public/
│   ├── images/                         # Local photography & layered hero hills assets (14 files)
│   ├── logo/                           # logo.png, logo-dark.png, logo-icon.png
│   └── favicon.{ico,png,svg}           # Multi-format favicons
├── src/
│   ├── app/
│   │   ├── globals.css                 # Tailwind v4 import & @keyframes lamp-pendulum
│   │   ├── layout.tsx                  # Root HTML layout, metadata, smooth scrolling
│   │   ├── page.tsx                    # Homepage composition
│   │   └── not-found.tsx               # Custom 404 / Coming Soon entry
│   └── components/
│       ├── home/
│       │   ├── hero/                   # HeroSection, HeroTurbineBackground
│       │   ├── about/                  # AboutSection, aboutOrbitData
│       │   ├── features/               # FeaturesGridSection
│       │   ├── services/               # ServicesSection, ServicesTurbineVisual
│       │   ├── projects/               # ProjectsSection, ProjectCard
│       │   ├── testimonials/           # TestimonialsSection, TestimonialCard
│       │   ├── blog/                   # BlogSection
│       │   └── cta/                    # CtaSection, CtaTurbineVisual
│       ├── not-found/                  # NotFoundPage, HangingLamp, ComingSoonContent,
│       │                               # ComingSoonMessage, CountdownTimer, WaitlistForm,
│       │                               # SocialProof, ReturnHomeLink
│       └── shared/
│           ├── navbar/                 # Navbar, NavbarActions
│           └── footer/                 # Footer, FooterLinks
├── next.config.ts                      # cacheComponents, partialPrefetching, Turbopack CSS loader
├── eslint.config.mjs                   # ESLint 9 flat config (next/core-web-vitals & typescript)
├── tsconfig.json                       # Strict TypeScript config with @/* -> ./src/*
└── package.json                        # Dependencies & scripts
```

---

## 🚀 Getting Started

### Prerequisites
- **[Bun](https://bun.sh/)** `1.3+` (recommended — `bun.lock` is included) or **Node.js** `20+`

### 1. Clone the repository

```bash
git clone https://github.com/kobirul5/poller_client.git
cd poller_client
```

### 2. Install dependencies

```bash
bun install
# or
npm install
```

### 3. Start the development server

```bash
bun dev
# or
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) for the main landing page, or any unmatched path such as [http://localhost:3000/coming-soon](http://localhost:3000/coming-soon) to preview the animated 404 / Coming Soon experience.

---

## 📜 Scripts & Tooling

| Command | Description |
| --- | --- |
| `bun dev` / `npm run dev` | Starts the Next.js development server |
| `bun run build` / `npm run build` | Creates an optimized production build (`next build`) |
| `bun start` / `npm run start` | Serves the production build (`next start`) |
| `bun run lint` / `npm run lint` | Runs ESLint 9 (`core-web-vitals` + `typescript` rules) |

### Notable Configuration (`next.config.ts`)
- **`cacheComponents: true`** & **`partialPrefetching: true`** enabled in Next.js 16.
- **Turbopack CSS rule** configured with `@tailwindcss/turbopack` (`4.3.3`) for `*.css` files.

---

## 🎨 Design System

| Token | Value | Usage |
| --- | --- | --- |
| **Brand Lime** | `#c0f339` / `#bcf527` / `#c6f436` | Primary CTAs, category pills, service accents, conversion banner |
| **Obsidian Dark** | `#08080a` / `#111113` | Services section, testimonials section, sub-footer, 404 canvas |
| **Clean Light** | `#ffffff` / `#fcfcfd` | About, Bento features, Projects, Blog, and Footer surfaces |
| **Typography & Borders** | `#0a0a0a`, `#525252`, `white/15` | High-contrast headings, subtle body copy, glassmorphism borders |

---

<div align="center">
  <sub>Built with Next.js 16, Tailwind CSS v4, and Motion — Powered by Clean Energy.</sub>
</div>
