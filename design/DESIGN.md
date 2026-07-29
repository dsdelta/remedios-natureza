---
name: Traditional Wellness Guide
colors:
  surface: '#fbf9f5'
  surface-dim: '#dbdad6'
  surface-bright: '#fbf9f5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3ef'
  surface-container: '#efeeea'
  surface-container-high: '#eae8e4'
  surface-container-highest: '#e4e2de'
  on-surface: '#1b1c1a'
  on-surface-variant: '#424844'
  inverse-surface: '#30312e'
  inverse-on-surface: '#f2f0ed'
  outline: '#727973'
  outline-variant: '#c2c8c2'
  surface-tint: '#496455'
  primary: '#173124'
  on-primary: '#ffffff'
  primary-container: '#2d4739'
  on-primary-container: '#98b5a3'
  inverse-primary: '#b0cebb'
  secondary: '#58605b'
  on-secondary: '#ffffff'
  secondary-container: '#dae2db'
  on-secondary-container: '#5c645f'
  tertiary: '#422401'
  on-tertiary: '#ffffff'
  tertiary-container: '#5c3a14'
  on-tertiary-container: '#d6a475'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#cbead6'
  primary-fixed-dim: '#b0cebb'
  on-primary-fixed: '#052014'
  on-primary-fixed-variant: '#324c3e'
  secondary-fixed: '#dce4de'
  secondary-fixed-dim: '#c0c8c2'
  on-secondary-fixed: '#161d19'
  on-secondary-fixed-variant: '#414944'
  tertiary-fixed: '#ffdcbe'
  tertiary-fixed-dim: '#f0bd8b'
  on-tertiary-fixed: '#2c1600'
  on-tertiary-fixed-variant: '#623f18'
  background: '#fbf9f5'
  on-background: '#1b1c1a'
  surface-variant: '#e4e2de'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
  headline-md:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 40px
  container-max: 1120px
  section-gap: 80px
---

## Brand & Style

The brand identity centers on "Ancestral Wisdom for Modern Living." It targets a wellness-conscious audience seeking natural, traditional, and home-grown remedies. The aesthetic is **Modern-Organic**, blending the structured reliability of a botanical encyclopedia with the warmth of a spa retreat.

The visual style is characterized by:
- **Serenity & Trust:** A palette of deep forest greens and warm parchment tones.
- **Editorial Elegance:** High-contrast serif typography for headings to evoke a sense of history and authority.
- **Clean Structure:** A organized "Bento Box" layout that keeps traditional information feeling fresh and accessible.
- **Subtle Tactility:** Soft shadows and delicate borders that suggest the physical texture of herbarium paper.

## Colors

The color palette is inspired by nature and apothecary materials. 

- **Primary Forest:** A deep, authoritative green (#173124) used for brand identity, main headings, and active states.
- **Parchment Neutrals:** A sophisticated range of off-whites and warm grays (ranging from #ffffff to #efeeea) that form the background layers, preventing the "starkness" of pure digital white.
- **Earthy Accents:** Muted ochre/brown (#422401) is used sparingly for tertiary importance, while a "Surface Tint" green (#496455) provides soft iconography color.
- **Feedback & Safety:** A clear, high-contrast Red (#ba1a1a) is reserved strictly for health warnings and safety notices.

## Typography

The system uses a classic pairing of a Serif display face and a Sans-Serif functional face.

- **Playfair Display:** Used for all headline and display roles. It conveys traditional authority and an editorial, high-end feel.
- **Inter:** Used for body text, UI labels, and captions. Its neutral, highly legible character balances the expressive nature of the serif headlines.
- **Hierarchy Strategy:** Large display titles use tight letter-spacing (-0.02em) to maintain a modern look despite the traditional font choice. Body text maintains a generous line-height (1.5x - 1.6x) for comfortable long-form reading of recipes and instructions.

## Layout & Spacing

The layout follows a **Fixed Grid** philosophy with a centered content container for desktop, maximizing at 1120px to prevent excessive line lengths.

- **The Bento Grid:** Category and Recipe sections utilize a multi-column grid with a 24px gutter. On desktop, this translates to 5 or 6 columns for compact items and 3 columns for cards.
- **Rhythm:** A base unit of 8px controls all spacing. Section headers are separated by a consistent 80px gap to provide significant "breathing room," reinforcing the calm brand personality.
- **Mobile Adaptation:** Side margins shrink to 20px on mobile. Complex grids reflow to 2 columns for categories and 1 column for recipe cards.

## Elevation & Depth

The system uses a "Low-Contrast Tonal" approach to depth. Instead of dramatic shadows, it relies on background color shifts and very soft, tinted shadows.

- **Surface Levels:** The primary background is `surface-bright`. Interactive cards sit on `surface-container-lowest` (pure white) to appear slightly raised.
- **Shadows:** A very soft, diffused shadow (`rgba(45, 71, 57, 0.08)`) is used on cards. Note the green tint in the shadow—this maintains the organic feel and prevents the UI from looking "dirty" as neutral gray shadows might.
- **Interactive States:** Hovering over elements triggers a slight vertical translation (-4px) and a subtle border color intensification rather than an increase in shadow depth.

## Shapes

The shape language is **Rounded**, favoring organic curves over sharp angles.

- **Standard Radius:** 0.5rem (8px) for buttons and small components.
- **Large Radius:** 0.75rem (12px) to 1rem (16px) for main content cards and the search input, creating a friendly, approachable container.
- **Pills:** Full rounding (9999px) is reserved for "Informational Tags" and navigation pills to distinguish them from functional, rectangular buttons.
- **Borders:** Thin, low-opacity borders (`outline-variant` at 30-40% opacity) define shapes without creating visual clutter.

## Components

### Buttons & Inputs
- **Primary Input:** The search bar is a centerpiece. It should be oversized (height ~64px), use a 12px radius, and include a clear icon prefix. The border should transition from `outline-variant` to `primary` on focus.
- **Pill Tags:** Used for content categorization. These use `secondary-container` backgrounds with a 1px border.

### Cards
- **Category Cards:** Centered icon (Material Symbols, thin weight) followed by a label. High-contrast white background with a transition to the primary color on hover.
- **Recipe Cards:** Top-aligned metadata tags followed by a `headline-md` title and clamped body text. These use a 12px corner radius.

### Navigation
- **Top Nav:** Minimalist, fixed-height (64px) with a subtle bottom border. Active links are indicated by a 2px primary border-bottom.
- **Mobile Bottom Nav:** A floating-effect bar with high-elevation shadows and icon-label pairs. The active item should be encased in a "pill" container of the `primary-container` color.

### Health Notices
- **Safety Banner:** A distinct `surface-container` block with an `error` icon. It uses a layout that separates the icon from the text to ensure the "Warning" isn't missed.