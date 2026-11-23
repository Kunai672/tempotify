---
name: Tempotify
description: Same most played tracks, different aesthetics.
colors:
  primary: "#1eb854"
  secondary: "#1DB88E"
  accent: "#1DB8AB"
  neutral: "#19362D"
  base-100: "#171212"
  base-content: "#1f2937"
  mixtape-gold: "#dfba5e"
  mixtape-pink: "#FE2A92"
  mixtape-cream: "#FFF0CC"
typography:
  body:
    fontFamily: "Inter, system-ui, sans-serif"
  display:
    fontFamily: "league_spartan, Arial, serif"
  headline:
    fontFamily: "indie_flower, cursive"
  label:
    fontFamily: "poppins, sans-serif"
rounded:
  btn: "1.9rem"
spacing:
  sm: "0.25rem"
  md: "1rem"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-content}"
    rounded: "{rounded.btn}"
  button-primary-hover:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.primary-content}"
    rounded: "{rounded.btn}"
  button-neutral:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.base-100}"
    rounded: "{rounded.btn}"
  card-default:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.base-content}"
    rounded: "0.5rem"
  card-grow:
    backgroundColor: "{colors.base-100}"
    textColor: "{colors.base-content}"
    rounded: "0.5rem"

---

# Design System: Tempotify

## Overview

**Creative North Star: "The Mixtape Wall"**

Tempotify is a bold and expressive aesthetic tool for Spotify enthusiasts who turn their listening history into post-worthy top-10 images. The system treats every screen as a mixtape wall: tactile, confident, and designed to be shared. Depth comes from tonal layering rather than drop shadows — surfaces sit flat at rest and gain presence through color contrast and border definition.

**Key Characteristics:**
- Forest green primary accent used sparingly for CTAs and borders
- Flat, tonal surfaces with no drop-shadow elevation
- Custom display and label fonts for template-specific personality
- daisyUI forest theme as the foundational layer

## Colors

The palette pairs a single forest-green primary accent with dark neutral surfaces, extended by template-specific custom colors for the Newspaper, Polaroid, Note, and Hot Pink templates.

### Primary
- **Forest Green** (#1eb854): Primary action buttons, borders, and accent highlights. Used on ≤10% of any given screen; its rarity is the point.

### Secondary
- **Forest Mint** (#1DB88E): Secondary actions and supporting accents.

### Accent
- **Mint Teal** (#1DB8AB): Tertiary accent for subtle highlights.

### Neutral
- **Deep Forest** (#19362D): Card and container backgrounds; dark surface layer.
- **Base-100** (#171212): Page background and footer surface.
- **Base-Content** (#1f2937): Primary text on dark surfaces.

### Template Customs
- **Mixtape Gold** (#dfba5e): Note template accent — icons, dividers, brand mark.
- **Mixtape Pink** (#FE2A92): Hot Pink template headline and accent strokes.
- **Mixtape Cream** (#FFF0CC): Hot Pink template background surface.

**The One Voice Rule.** The primary accent (#1eb854) is used on ≤10% of any given screen. Its rarity is the point.

## Typography

**Display Font:** league_spartan (with Arial fallback)
**Body Font:** Inter (with system-ui fallback)
**Label Font:** poppins (with sans-serif fallback)

**Character:** Display faces are bold and uppercase-forward for template headlines; body text relies on Inter for readability; labels use poppins for small, crisp UI copy.

### Hierarchy
- **Display** (bold, 5rem/6xl equivalent): Template headlines like "Tempotify News" or list titles.
- **Headline** (bold, 2.25rem/5xl): Page titles such as "Tempotify Templates" and "Your Tempotify List."
- **Title** (bold, 1.25rem/2xl): Section headings within cards and forms.
- **Body** (regular, 1rem): Paragraph text and descriptions.
- **Label** (medium, 0.875rem, uppercase): Form labels, badge text, and small UI copy.

## Layout

Grid-based template galleries with responsive column counts (1 col mobile → 3-5 cols desktop). Hero sections use daisyUI `hero`/`hero-content` patterns with center-aligned content on mobile, left-aligned on desktop. Container widths cap at `max-w-96` (384px) for preview cards and `w-4/5` (80%) for content columns. Spacing rhythm uses Tailwind's default scale (4px base unit) with common steps at `p-4`, `p-8`, `p-10`, `gap-4`, `gap-8`, `mb-4`, `mb-6`, `mb-8`.

## Elevation & Depth

Flat by default. Depth is conveyed through tonal layering (dark neutral surfaces on darker base backgrounds) and border definition (`border-2 border-primary`), not drop shadows. Cards use `shadow-xl` from daisyUI for subtle lift where needed, but the system's governing philosophy is flat/tonal.

### Shadow Vocabulary
- **Card lift** (`shadow-xl`): daisyUI card shadow on template cards and preview containers.

**The Flat-By-Default Rule.** Surfaces are flat at rest. Shadows appear only as a response to state (hover, elevation, focus) and never as structural depth.

## Shapes

Rounded buttons default to `1.9rem` (pill-shaped) per daisyUI forest theme. Cards use `rounded-box` (standard daisyUI card radius). Template artboards are fixed at `w-[540px] h-[960px]` with `rounded-box` or `rounded-none` depending on template. Images use `object-cover` with `aspect-square` or custom aspect ratios per template.

## Components

### Buttons
- **Shape:** Pill-shaped (1.9rem radius per daisyUI forest `--rounded-btn`)
- **Primary:** Forest Green background (#1eb854), white text, full-width on mobile
- **Hover / Focus:** Transitions to Mint Teal (#1DB8AB) on hover
- **Secondary / Neutral:** Neutral dark background (#19362D) with light text; used for "Refresh Preview" and tertiary actions

### Chips
- **Style:** `badge badge-outline` — transparent background, colored border, matching text color
- **State:** `border-primary` when selected, `border-transparent` when unselected

### Cards / Containers
- **Corner Style:** `rounded-box` (daisyUI standard card radius)
- **Background:** Neutral dark (#19362D) or Base-100 (#171212)
- **Shadow Strategy:** `shadow-xl` for card lift; flat elsewhere per Flat-By-Default Rule
- **Border:** `border-2` with `border-primary` for selected states; `border-transparent` otherwise
- **Internal Padding:** `p-4` to `p-10` depending on container; cards use `card-body`/`card-actions` daisyUI spacing

### Inputs / Fields
- **Style:** `input input-bordered` / `select select-bordered` / `textarea textarea-bordered` — daisyUI bordered fields
- **Focus:** daisyUI default focus ring
- **Error / Disabled:** `label-text-alt text-red-600` for validation messages

### Navigation
- **Style:** `navbar bg-base-100 border-b-2 border-primary` — dark base background with forest green bottom border
- **Typography:** Brand name in bold, links in `menu menu-horizontal`
- **States:** Authenticated state shows user avatar + "Logged in"; unauthenticated shows `btn btn-primary` "Connect" button
- **Mobile:** Horizontal menu collapses gracefully; no off-canvas drawer

### FlipWords (signature component)
- **Motion:** framer-motion letter-by-letter flip animation with spring physics (stiffness 100, damping 10, duration 0.4s)
- **Colors:** `text-primary` with `font-bold` weight
- **Behavior:** Cycles through a word array every 2000ms on the hero section

## Do's and Don'ts

### Do:
- **Do** use Forest Green (#1eb854) for primary CTAs and borders only; keep it under 10% of screen area.
- **Do** rely on tonal layering and borders for depth rather than drop shadows.
- **Do** use daisyUI component classes (`btn`, `card`, `badge`, `input`, `navbar`) as the foundational layer before custom CSS.
- **Do** export template previews as fixed 540×960px artboards for consistent image output.

### Don't:
- **Don't** invent new accent colors outside the established palette without updating DESIGN.md frontmatter.
- **Don't** add drop shadows as structural depth; the system is flat-by-default.
- **Don't** redefine token values in prose that differ from the frontmatter; the frontmatter is normative.
