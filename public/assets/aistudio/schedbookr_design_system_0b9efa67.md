---
name: "SchedBookr Design System"
description: "Minimalist, light-first SaaS design system for SchedBookr appointment booking, combining crisp navy and emerald authority with soft lavender and blue accents."
---

## Overview

SchedBookr is an appointment booking and scheduling platform for small service businesses—barbershops, hair and beauty salons, nail technicians, consultants, and personal trainers. The interface embodies calm clarity and effortless precision: **"Bookings without the back-and-forth."**

The visual direction pairs **predominantly white and off-white surfaces** with **generous whitespace**, **large editorial Manrope headings**, and **crisp Inter interface typography**. Depth is achieved through hairline borders, subtle tonal layering (`#FFFFFF` → `#F9FAFB` → `#F1F2F9`), and soft, diffused ambient shadows rather than heavy drop shadows or dark backgrounds.

### Do's and Don'ts

- **Do** keep backgrounds predominantly white (`#FFFFFF`) and off-white (`#F9FAFB`), using pale lavender (`#F1F2F9`) for subtle surface containers and soft lavender/blue gradients sparingly as atmospheric accents.
- **Do** use Primary Navy (`#14213D`) for primary actions and high-contrast headings, and Emerald (`#16A085` / `#006B58`) for positive booking confirmations, active availability, and subtle highlights.
- **Do** use clean, modern line icons (Material Symbols Outlined) and realistic appointment-booking data.
- **Don't** use excessive dark backgrounds, overly colourful interfaces, heavy shadows, cluttered dashboards, or unnecessary animations.
- **Don't** introduce unrelated analytics charts, AI assistants, founder profiles, or milestone statistics—this is a focused appointment booking product.
- **Don't** replace the SchedBookr abstract two-part symbol with a generic calendar icon.

## Colors

The palette anchors on **Primary Navy (`#14213D`)** and **Emerald (`#16A085`)** for brand authority and booking clarity, supported by subtle **Lavender (`#A5A4FA`)**, **Soft Blue (`#80E5FF`)**, and **Pale Lavender (`#F1F2F9`)** accents on **White (`#FFFFFF`)** and **Off-white (`#F9FAFB`)** grounds.

- **Brand Tokens:** Exact brand colors preserved verbatim for brand surfaces, gradients, and decorative highlights.
- **Semantic Roles:** Contrast-compliant pairs for UI text, buttons, cards, and status indicators.

```yaml
colors:
  primary-navy: "#14213D"
  emerald: "#16A085"
  emerald-deep: "#006B58"
  lavender: "#A5A4FA"
  soft-blue: "#80E5FF"
  pale-lavender: "#F1F2F9"
  off-white: "#F9FAFB"
  white: "#FFFFFF"
  charcoal: "#263238"
  primary: "#5B58EB"
  on-primary: "#FFFFFF"
  primary-container: "#EDF0FF"
  on-primary-container: "#0D1B36"
  accent-cyan: "#0284C7"
  on-accent-cyan: "#131313"
  secondary: "#006B58"
  on-secondary: "#FFFFFF"
  secondary-container: "#E6F7F3"
  on-secondary-container: "#00382D"
  tertiary: "#5655A5"
  on-tertiary: "#FFFFFF"
  tertiary-container: "#F1F2F9"
  on-tertiary-container: "#272574"
  surface: "#FFFFFF"
  on-surface: "#14213D"
  surface-container-low: "#F9FAFB"
  surface-container: "#F1F2F9"
  surface-container-high: "#E2E2EA"
  on-surface-variant: "#45464D"
  outline: "#E2E2EA"
  outline-strong: "#C5C6CE"
  success: "#006B58"
  on-success: "#FFFFFF"
  success-container: "#E6F7F3"
  on-success-container: "#00382D"
  warning: "#8C5000"
  on-warning: "#FFFFFF"
  warning-container: "#FFF4E5"
  on-warning-container: "#4D2B00"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  error-container: "#FFEDEA"
  on-error-container: "#410002"
```

## Typography

**Manrope** drives all display and section headings with tight, confident tracking, while **Inter** handles all interface copy, navigation, form controls, and tabular scheduling data. **Source Code Pro** is reserved for public booking URLs and time-slot codes where monospace alignment helps scanning.

```yaml
typography:
  display-lg:
    fontFamily: "Manrope"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 64px
    letterSpacing: -1.2px
  display-lg-mobile:
    fontFamily: "Manrope"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.6px
  display-md:
    fontFamily: "Manrope"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 52px
    letterSpacing: -0.8px
  display-md-mobile:
    fontFamily: "Manrope"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Manrope"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.6px
  headline-lg-mobile:
    fontFamily: "Manrope"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.3px
  headline-md:
    fontFamily: "Manrope"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.4px
  headline-sm:
    fontFamily: "Manrope"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

The marketing site uses a centered **Fixed-Max-Width Grid** (`1200px` max container with `24px` mobile / `32px` desktop page margins) with generous vertical section rhythm (`96px` on desktop, `64px` on mobile). The business dashboard uses a **240px persistent left sidebar** on desktop (`>=1024px`) paired with a fluid main workspace (`32px` padding), collapsing to a slide-over drawer on mobile. The public customer booking flow uses a **focused single-column container** (`560px` max width on desktop, full-bleed with `16px` margins on mobile) for effortless thumb-friendly booking.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  3xl: 48px
  4xl: 64px
  section: 96px
```

## Elevation & Depth

Hierarchy relies on **tonal surface separation** (`#FFFFFF` cards over `#F9FAFB` sections and `#F1F2F9` accent containers) and **thin 1px borders** (`#E2E2EA`). Shadows are reserved strictly for elevated product mockups, dropdowns, and modals—always soft, wide-diffused, and tinted with `#14213D` at 4–8% opacity. Never use heavy drop shadows or dark glassmorphism.

## Shapes

Cards, inputs, buttons, and product mockups share a refined, approachable rounded geometry. Inner elements step down in radius relative to their parent container (`inner = outer - padding`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  full: 9999px
```

## Motion & Micro-interaction

Motion is restrained, crisp, and purposeful. Buttons and interactive rows respond immediately within `120ms` via subtle background or border transitions. Never animate layout properties or add decorative looping animations. Honor `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Direct, calm, and practical—written for busy service owners and their clients. Avoid hype, buzzwords ("Reimagine", "Revolutionize", "AI-powered"), or filler.
- **Capitalisation:** Sentence case for all UI headings, buttons, navigation items, and form labels.
- **Terminology:** Use *appointment* (not *session* or *event*), *service* (not *offering*), *customer* (for public booking) or *client*, and *booking link* (not *portal URL*).
- **Actions:** Verb-first labels that state the outcome (`Get Started Free`, `Copy Booking Link`, `Mark Completed`, `Add Service`).
- **Numbers & Time:** Use `tabular-nums` on all prices (`$45.00`), durations (`45 min`), dates (`Mon, Dec 14`), and time slots (`10:30 AM`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-group`
- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
