# Project Context & AI Documentation

## 1. Project Overview
- **Name**: Marwa Renewable Energy Website
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 5
- **UI & Runtime**: React 19, Motion for React (`motion/react`)
- **Styling**: Tailwind CSS v4, Lucide Icons

## 2. Directory Architecture
```text
src/
├── app/
│   ├── layout.tsx         # Root layout with fonts & metadata
│   ├── page.tsx           # Assembles homepage sections
│   └── globals.css        # Tailwind v4 import & base rules
│
├── components/
│   ├── shared/
│   │   ├── navbar/        # Shared glassmorphism navigation & actions
│   │   └── footer/        # Shared site footer with links & newsletter
│   │
│   └── home/
│       ├── hero/          # HeroSection with background imagery & metric card
│       ├── about/         # AboutSection with scattered floating image cards
│       ├── features/      # FeaturesGridSection (3-column Bento grid)
│       ├── services/      # ServicesSection (dark luxury accordion-style rows)
│       ├── projects/      # ProjectsSection (featured portfolio cards)
│       ├── testimonials/  # TestimonialsSection (dark theme rating & review cards)
│       ├── blog/          # BlogSection (latest energy insights & articles)
│       └── cta/           # CtaSection (vibrant lime banner with turbine art)
│
public/
└── images/                # Local high-res clean energy assets
```

## 3. Styling & Design Conventions
- **Primary Brand Accent**: `#c0f339` (vibrant lime green)
- **Dark Background**: `#08080a` / `#0a0b0d` (luxury deep black)
- **Light Background**: `#ffffff` / `#fcfcfd`
- **Text**: `#0a0a0a` (headings), `#525252` (subtitles/body)
- **Interactive Buttons**: High-radius capsules (`rounded-full`) with active scale feedback and subtle glow.
- **Animations**: Subtle Motion viewport reveals (`motion/react`), smooth scroll navigation.

## 4. Development Commands
- Run development: `npm run dev` or `bun dev`
- Build project: `npx next build`
- Typecheck & Lint: `npm run lint`
