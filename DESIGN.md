---
name: Tempotify
description: Spotify listening history with a futuristic Slyte-inspired obsidian glass aesthetic.
colors:
  primary: "#1DB954"
  secondary: "#1ed760"
  accent: "#1DB8AB"
  neutral: "#141414"
  base-100: "#0a0a0a"
  base-200: "#111111"
  base-300: "#161616"
  base-content: "#EDEDED"
  text-muted: "#888888"
  border-subtle: "rgba(255, 255, 255, 0.08)"
  surface-glass: "rgba(255, 255, 255, 0.03)"
  mixtape-gold: "#dfba5e"
  mixtape-pink: "#FE2A92"
  mixtape-cream: "#FFF0CC"
typography:
  display:
    fontFamily: "DM Sans, sans-serif"
    tracking: "-0.03em"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
  label:
    fontFamily: "DM Sans, sans-serif"
rounded:
  btn: "9999px"
  card: "1.25rem"
spacing:
  sm: "0.5rem"
  md: "1rem"
  lg: "2rem"
---

# Design System: Tempotify (Slyte-Inspired Obsidian & Emerald)

## Overview

**Creative North Star: "The Obsidian Sound Stage"**

Tempotify merges the aesthetic excellence of Slyte.app with personal Spotify listening history. Pitch-black obsidian surfaces (`#0a0a0a`), frosted glass cards (`rgba(255, 255, 255, 0.03)`), ambient emerald glows (`#1DB954`), and tight geometric typography (`DM Sans` at `-0.03em`) frame both vintage tactile templates and new dark futuristic music receipts.

## Color Foundation
- **Base Background:** `#0a0a0a` (Pitch obsidian canvas)
- **Glass Surfaces:** `rgba(255, 255, 255, 0.03)` with `backdrop-blur-md`
- **Borders & Dividers:** `rgba(255, 255, 255, 0.08)` hairline dividers
- **Brand Accent:** `#1DB954` Spotify Electric Emerald (for CTAs, active states, and diffuse ambient radial backlights)
- **Text:** High-contrast off-white `#EDEDED` (primary) and muted silver `#888888` (secondary)

## Typography
- **Headings & Badges:** `DM Sans` with `-0.03em` tight tracking
- **Body & Controls:** `Inter` for crisp density and readability
- **Template Faces:** Kept preserved inside templates (Newspaper: `league_spartan`, Note: `indie_flower`, etc.)

## Component System
- **PillButton:** Fully rounded (`rounded-full`) with subtle emerald glow hover effects
- **GlassCard:** 1px hairline border with soft gradient hover shine
- **BadgePill:** `rounded-full` status indicators with glowing dot markers
- **BentoGrid:** Asymmetric multi-card layouts featuring dynamic highlights and stats

## Template Strategy ("Exhibition Gallery")
1. **Newspaper:** Classic vintage newsprint editorial
2. **Polaroid:** Vintage instant film stack
3. **Note:** Apple Notes-style textured memo
4. **Hot Pink:** Y2K bubbly pink card
5. **Onyx Glass (New Flagship):** Dark glassmorphic digital receipt with illuminated Spotify emerald soundbars and glowing typography
