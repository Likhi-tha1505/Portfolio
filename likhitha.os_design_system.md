---
name: "LIKHITHA.OS Cosmic Purple"
description: "Immersive dark sci-fi operating system and personal galaxy design system for Sai Likhitha."
---

## Overview

LIKHITHA.OS is a dark cinematic science-fiction universe and interactive operating system for Sai Likhitha, an Artificial Intelligence and Data Science student. The interface avoids conventional SaaS dashboards and card grids in favor of a deep-space spatial canvas where floating miniature worlds, orbital telemetry, and a central 3D astronaut guide coexist with minimal, refined glassmorphic HUD controls.

## Colors

The palette anchors on Midnight Navy and Deep Space Blue for atmospheric depth, illuminated by Cosmic Purple, Electric Violet, Lavender, and Electric Blue accents. Text pairs Soft White and Muted Lavender against deep surfaces for effortless legibility without harsh pure-black halation.

```yaml
colors:
  midnight-navy: "#080817"
  deep-space-blue: "#10102B"
  cosmic-purple: "#5426A8"
  electric-violet: "#8B5CF6"
  lavender: "#C4B5FD"
  electric-blue: "#60A5FA"
  soft-white: "#F5F3FF"
  muted-lavender: "#A7A0C2"
  surface: "#080817"
  on-surface: "#F5F3FF"
  surface-container: "#10102B"
  on-surface-variant: "#A7A0C2"
  surface-container-high: "#1A1A3E"
  primary: "#5426A8"
  on-primary: "#F5F3FF"
  secondary: "#8B5CF6"
  on-secondary: "#080817"
  tertiary: "#60A5FA"
  on-tertiary: "#080817"
  outline: "#5C5C6B"
  outline-variant: "#2F2F40"
```

## Typography

A four-font sci-fi editorial hierarchy: **Space Grotesk** for major headings, **Inter** for clean interface copy, **Orbitron** for small futuristic HUD labels, and **JetBrains Mono** for technical telemetry and coordinates.

```yaml
typography:
  display-lg:
    fontFamily: "Space Grotesk"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Space Grotesk"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.1px
  hud-sm:
    fontFamily: "Orbitron"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 1.4px
  label-lg:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.2px
  mono-meta:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
```

## Layout & Spacing

Designed for a full-screen 1440x900 desktop spatial viewport. Peripheral HUD chrome (top-left wordmark, top-right system telemetry, bottom floating navigation dock) stays anchored at a consistent 28px safe margin, leaving the central galaxy, orbital paths, six floating worlds, and Mini Likhitha completely unobstructed.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  hud-margin: 28px
```

## Elevation & Depth

Depth is achieved through atmospheric radial lighting, subtle orbital rings, and restrained dark glassmorphism (`backdrop-blur-md` over translucent `#10102B` surfaces with delicate 1px `#8B5CF6`/`#C4B5FD` low-opacity borders). Avoid heavy drop shadows or stacked nested cards.

## Shapes

HUD pills, docks, and dialogue bubbles use smooth, futuristic radii (`16px` to `9999px` pill forms) paired with crisp `1px` luminous borders.

```yaml
rounded:
  sm: 6px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 28px
  full: 9999px
```

## Motion & Micro-interaction

Floating worlds and Mini Likhitha exhibit gentle, weightless zero-gravity drift, while HUD interactions (dock hover, destination selection, dialogue transitions) respond crisply within 180ms.

```yaml
motion:
  state-change:
    duration: 180ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 320ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Concise, curious, and warmly futuristic. Interface labels use crisp Orbitron uppercase or clean Inter sentence case. Mini Likhitha speaks in a friendly, direct first-person guide voice ("Hey! Welcome to my universe. I'm Mini Likhitha. Shall we explore?").

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
