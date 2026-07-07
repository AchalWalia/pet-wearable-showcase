# DESIGN.md — Smart Pet Wearable Showcase Site

---

## Overview

A light, airy showcase site with soft pastel lavender accents. Clean typography, rounded pill-shaped CTAs, and generous whitespace create a friendly, premium feel. The aesthetic is modern and approachable, perfect for a pet-focused product.

**Theme:** Light (Pastel)
**Density:** Comfortable
**Max width:** 1200px

---

## Colors

### Primary Palette

| Name | Hex | Token | Usage |
|------|-----|-------|-------|
| Soft Lavender | `#b8a5e3` | `--primary` | Primary accent. CTAs, active states, links. |
| Lavender Hover | `#a08fd4` | `--primary-hover` | Button hover state. |
| Lavender Light | `#e8e0f7` | `--primary-light` | Subtle backgrounds, selection highlight. |

### Secondary Colors

| Name | Hex | Token | Usage |
|------|-----|-------|-------|
| Soft Violet | `#c9b8f0` | `--secondary` | Secondary accents, gradients. |
| Violet Light | `#f0ebfa` | `--secondary-light` | Subtle section backgrounds. |
| Soft Pink | `#f0c6d9` | `--accent` | Decorative accents, highlights. |
| Pink Light | `#fae8f0` | `--accent-light` | Subtle hover states. |

### Text Colors

| Name | Hex | Token | Usage |
|------|-----|-------|-------|
| Deep Violet | `#2d2640` | `--foreground` | Primary text, headlines. |
| Muted Violet | `#6b5f80` | `--muted-foreground` | Secondary text, subheadings. |
| Light Violet | `#9990a8` | `--text-muted` | Tertiary text, captions. |

### Surface Colors

| Name | Hex | Token | Usage |
|------|-----|-------|-------|
| Off White | `#faf8ff` | `--background` | Page background. |
| White | `#ffffff` | `--card` | Card surfaces, elevated elements. |
| Muted | `#f5f3fa` | `--muted` | Subtle backgrounds, input fields. |
| Border | `#e5dff0` | `--border` | Borders, dividers. |

---

## Typography

### Font Families

| Font | Token | Role |
|------|-------|------|
| Archivo | `--font-sans` | Primary typeface. Headlines, body, navigation. |
| Figtree | `--font-button` | Button labels only. Softer than Archivo. |

**Fallbacks:** `ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`

### Font Weights

| Weight | Value | Usage |
|--------|-------|-------|
| Regular | 400 | Body text, links |
| Semibold | 600 | Subheads, nav, button labels |
| Bold | 700 | Display headlines |

### Type Scale

| Role | Size | Line Height | Token |
|------|------|-------------|-------|
| Display | 72px | 0.98 | `--text-display` |
| Display Large | 50px | 1.05 | `--text-display-lg` |
| Heading Large | 42px | 1.07 | `--text-heading-lg` |
| Heading | 32px | 1.20 | `--text-heading` |
| Subheading | 20px | 1.30 | `--text-subheading` |
| Body | 16px | 1.50 | `--text-body` |
| Body Small | 14px | 1.50 | `--text-body-sm` |
| Caption | 12px | 1.56 | `--text-caption` |

---

## Spacing

### Scale

| Token | Value |
|-------|-------|
| `--spacing-8` | 8px |
| `--spacing-12` | 12px |
| `--spacing-16` | 16px |
| `--spacing-24` | 24px |
| `--spacing-32` | 32px |
| `--spacing-48` | 48px |
| `--spacing-64` | 64px |
| `--spacing-80` | 80px |

### Layout Values

| Property | Value |
|----------|-------|
| Page max-width | 1200px |
| Section vertical padding | 64-96px |
| Content max-width (text) | 800px |
| Card padding | 24px |
| Element gap | 16px |

---

## Border Radius

| Element | Radius |
|---------|--------|
| Buttons | 9999px (full) |
| Tags/Pills | 9999px (full) |
| Cards | 16px |
| Inputs | 12px |

**Rule:** Buttons are always pill-shaped. Cards get soft rounding.

---

## Components

### Primary Button (Pill)
- Background: Soft Lavender `#b8a5e3`
- Hover: Lavender Hover `#a08fd4`
- Label: White `#ffffff`, 16px Figtree 600
- Radius: 9999px (full)
- Padding: 12px vertical, 32px horizontal
- Shadow: subtle (0 2px 8px rgba(184, 165, 227, 0.25))

### Outlined Button
- Background: transparent
- Border: 2px Soft Lavender `#b8a5e3`
- Hover: Fill with primary, white text
- Label: Soft Lavender `#b8a5e3`, 16px Figtree 600
- Radius: 9999px (full)

### Card
- Background: White `#ffffff`
- Radius: 16px
- Padding: 24px
- Shadow: subtle (0 4px 16px rgba(0, 0, 0, 0.06))
- Border: 1px `#e5dff0`

### Badge/Tag
- Background: Muted `#f5f3fa`
- Border: 1px `#e5dff0`
- Label: Muted Foreground `#6b5f80`, 14px
- Radius: 9999px
- Padding: 6px 16px

---

## Do's and Don'ts

### Do
- Use Soft Lavender `#b8a5e3` as the primary accent
- Keep buttons pill-shaped (full radius)
- Use generous whitespace between sections
- Use subtle shadows for depth
- Keep text hierarchy clear (Deep Violet → Muted Violet → Light Violet)

### Don't
- Use dark backgrounds (this is a light pastel theme)
- Use harsh shadows
- Mix too many accent colors
- Use sharp corners on buttons
- Overcrowd sections

---

## CSS Custom Properties

```css
:root {
  /* Pastel Color Palette */
  --background: #faf8ff;
  --foreground: #2d2640;

  /* Primary - Soft Lavender */
  --primary: #b8a5e3;
  --primary-hover: #a08fd4;
  --primary-light: #e8e0f7;

  /* Secondary - Soft Violet */
  --secondary: #c9b8f0;
  --secondary-light: #f0ebfa;

  /* Accent - Soft Pink */
  --accent: #f0c6d9;
  --accent-light: #fae8f0;

  /* Neutrals */
  --muted: #f5f3fa;
  --muted-foreground: #6b5f80;
  --border: #e5dff0;

  /* Text */
  --text-primary: #2d2640;
  --text-secondary: #6b5f80;
  --text-muted: #9990a8;

  /* Surfaces */
  --card: #ffffff;
  --card-foreground: #2d2640;
}
```

---

## Decision Log

All design decisions made during the build are recorded here.

| Date | Decision | Rationale |
|------|----------|-----------|
| 2024-XX-XX | Switched from dark theme to pastel | User requested pastel colors for a friendlier, more approachable pet product aesthetic. |
| 2024-XX-XX | Soft Lavender as primary accent | Maintains the violet family from original Stability AI reference while being softer and more approachable. |
| 2024-XX-XX | Light background (#faf8ff) | Off-white with subtle lavender tint creates warmth and cohesion with accent colors. |
| 2024-XX-XX | Pill-shaped buttons | Retained from original design system. Distinctive and friendly. |
| 2024-XX-XX | Archivo as primary font | Editorial feel with good readability. Tight line-heights on display sizes. |
| 2024-XX-XX | Subtle shadows | Light theme allows soft shadows for depth without looking harsh. |

---

## Notes for Build

- Load Archivo (400, 600, 700) and Figtree (600) from Google Fonts
- Mobile responsive: reduce display headlines to 32-42px
- All images provided by user (photos, Claude screenshots, Edge Impulse charts)
- Single CTA: "Know more about me" → LinkedIn
