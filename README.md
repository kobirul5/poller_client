# Poller — Eco-Friendly Energy Solutions

A modern renewable energy landing page and web experience built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Motion** (`motion/react`).

Poller showcases clean wind, solar, and battery energy storage solutions through layered animated SVG wind turbines, scroll-choreographed orbital imagery, an infinite testimonial marquee, bento feature grids, and a custom animated 404 / Coming Soon experience.

---

## ✨ Features & Sections

### Landing Page (`/`)
- **Floating Glassmorphism Navbar** (`src/components/shared/navbar`): Fixed pill navigation bar that adapts background opacity and blur on scroll, paired with a responsive animated mobile drawer menu (`Home`, `About`, `Services`, `Projects`, `Blog`, `Contact Us`).
- **Hero Section** (`src/components/home/hero`): Multi-layered landscape backdrop combining sky/hills photography (`hero-hills-sky.jpg`), three animated SVG wind turbines with continuous rotor rotation, foreground hill occlusion (`hero-hills-foreground.png`), and a glassmorphic `254M+ kWh` clean energy metric card.
- **About Orbit Showcase** (`src/components/home/about`): Scroll-triggered (`useInView`) choreography where the central copy scales into place and 7 renewable energy cards expand outward onto a continuously rotating orbital ring (`useAnimationFrame`), with counter-rotating upright cards, responsive breakpoint sizing, and hover slowdown.
- **Key Advantages Bento Grid** (`src/components/home/features`): 3-column bento layout highlighting *Wind Energy 24/7*, *Certified Green Solutions*, *Community & Partnership* (avatar stack), and *Solar Installation*.
- **Renewable Energy Services** (`src/components/home/services`): Dark `#08080a` split layout featuring an animated studio-lit SVG wind turbine alongside 5 interactive capability rows (*Solar PV Systems*, *Wind Farm Maintenance*, *Technical Consulting*, *Battery Energy Storage*, *Clean Transition Approach*).
- **Selected Portfolio** (`src/components/home/projects`): 3-column project showcase (*Solar PV Systems — 45 MW*, *Wind Turbine Park — 120 MW*, *Hybrid Energy Grid — 85 MW*) with custom inverted corner-cutout image frames and lime action buttons.
- **Client Voices Marquee** (`src/components/home/testimonials`): Seamless infinite right-to-left horizontal marquee powered by `useAnimationFrame` with hover-to-pause behavior and reduced-motion scroll fallback.
- **Latest News / Blog** (`src/components/home/blog`): 3-column article grid with category badges, publication dates, and estimated read times.
- **Solar CTA Banner** (`src/components/home/cta`): High-contrast lime (`#bcf527`) conversion section backed by a centered animated white SVG wind turbine.
- **Footer** (`src/components/shared/footer`): Brand logo, interactive newsletter subscription form, 4-column link directory, contact details, and a dark sub-footer bar.

### Custom 404 / Coming Soon Page (`not-found.tsx`)
- **Pendulum Hanging Lamp** (`src/components/not-found/HangingLamp.tsx`): CSS keyframe-animated swinging overhead lamp (`@keyframes lamp-pendulum`) with a metallic SVG cone shade and soft volumetric light beam.
- **Pre-Launch UI**: Gradient `"COMING SOON"` display heading, live 1-second countdown timer (`CountdownTimer.tsx`), email waitlist signup form (`WaitlistForm.tsx`), avatar stack social proof, and return-home link.

> **Accessibility**: Continuous turbine, orbit, marquee, and pendulum animations respect `prefers-reduced-motion` (`useReducedMotion` / CSS media query).

---

## 🛠️ Tech Stack

| Category | Technology |
| --- | --- |
| **Framework** | Next.js `16.4.6` (App Router, `cacheComponents`, `partialPrefetching`, Turbopack) |
| **UI Library** | React `19.3.0`, React DOM `19.3.0` |
| **Language** | TypeScript `^5` (`strict: true`, `@/*` -> `./src/*`) |
| **Styling** | Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`), `tw-animate-css` |
| **Animations** | Motion for React (`motion` `^14.14.0`) & CSS Keyframes |
| **Icons & Primitives** | `lucide-react`, `@base-ui/react`, `class-variance-authority`, `cn` |
| **Linting** | ESLint `^9` (`eslint-config-next/core-web-vitals`, `eslint-config-next/typescript`) |
| **Package Manager** | Bun (`bun@1.3.12`) |

---

## 📁 Project Structure

```text
├── public/
│   ├── images/                     # Local photography & layered hero landscape assets
│   ├── logo/                       # Light, dark, and icon brand logos
│   ├── favicon.ico / .png / .svg   # Site favicons
├── src/
│   ├── app/
│   │   ├── globals.css             # Tailwind v4 entry & lamp pendulum keyframes
│   │   ├── layout.tsx              # Root layout, metadata, smooth scrolling
│   │   ├── page.tsx                # Homepage section composition
│   │   └── not-found.tsx           # Custom 404 / Coming Soon route
│   └── components/
│       ├── home/
│       │   ├── hero/               # HeroSection, HeroTurbineBackground
│       │   ├── about/              # AboutSection, aboutOrbitData
│       │   ├── features/           # FeaturesGridSection
│       │   ├── services/           # ServicesSection, ServicesTurbineVisual
│       │   ├── projects/           # ProjectsSection, ProjectCard
│       │   ├── testimonials/       # TestimonialsSection, TestimonialCard
│       │   ├── blog/               # BlogSection
│       │   └── cta/                # CtaSection, CtaTurbineVisual
│       ├── not-found/              # NotFoundPage, HangingLamp, CountdownTimer, WaitlistForm, etc.
│       └── shared/
│           ├── navbar/             # Navbar, NavbarActions
│           └── footer/             # Footer, FooterLinks
├── next.config.ts                  # Next.js & Turbopack CSS loader config
├── eslint.config.mjs               # ESLint flat config
├── tsconfig.json                   # TypeScript compiler options
└── package.json                    # Dependencies and scripts
```

---

## 🚀 Getting Started

### Prerequisites
- [Bun](https://bun.sh/) (recommended, `bun.lock` included) or [Node.js](https://nodejs.org/) 20+

### 1. Install dependencies

```bash
bun install
# or
npm install
```

### 2. Run the development server

```bash
bun dev
# or
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the site. To preview the custom 404 / Coming Soon page, visit any unmatched route such as [http://localhost:3000/coming-soon](http://localhost:3000/coming-soon).

---

## 📜 Available Scripts

| Command | Description |
| --- | --- |
| `bun dev` / `npm run dev` | Starts the Next.js development server |
| `bun run build` / `npm run build` | Builds the application for production |
| `bun start` / `npm run start` | Runs the production server |
| `bun run lint` / `npm run lint` | Runs ESLint across the codebase |

---

## 🎨 Design Tokens

- **Primary Accent**: `#c0f339` / `#bcf527` / `#c6f436` (Lime Green)
- **Dark Surfaces**: `#08080a`, `#111113`
- **Light Surfaces**: `#ffffff`, `#fcfcfd`
- **Typography**: System sans-serif (`font-sans`) with tight display tracking and high-contrast headings (`#0a0a0a` on light, `#ffffff` on dark)
