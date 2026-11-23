# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Spotify enthusiasts who want to create post-worthy top 10 lists of their favorite tracks or artists for social media sharing.

## Product Purpose

Tempotify lets Spotify users connect their account, pick an aesthetic template, customize a top artists or top tracks list by time range, and export the result as a JPEG image to share. It exists to make playlist screenshots shareable and post-worthy.

## Positioning

More templates than Receiptify. Tempotify extends the receipt-style playlist image idea by offering multiple aesthetic templates (Newspaper, Polaroid, Note, Hot Pink) plus customizable metric, time range, and image export.

## Operating Context

Spotify OAuth authorization code flow with access token storage in localStorage; user profile cached via Firebase Realtime Database; image rendering via html-to-image; static site exported with `next export` and deployed to Firebase Hosting.

## Capabilities and Constraints

- Connect Spotify account via OAuth
- Select from four templates: Newspaper, Polaroid, Note, Hot Pink
- Choose metric: Top Artists or Top Tracks
- Choose time range: Last Month, Last 6 Months, Last Year
- Preview rendered list image before export
- Export list image as JPEG
- Static export only (`output: "export"` in Next.js config); no server-side rendering or API routes
- daisyUI forest theme with darkMode class-based

## Brand Commitments

Tempotify brand; tempotify.app domain; Spotify integration.

## Evidence on Hand

- About page narrative referencing Receiptify by Michelle Liu as inspiration
- Footer copyright: tempotify.app
- No testimonials, case studies, or press assets on hand

## Product Principles

1. Shareable aesthetic output first — every screen should produce something post-worthy.
2. Minimal friction from connect to export — fewest possible steps.
3. Spotify data accuracy — list content must reflect the user's actual Spotify listening history.
4. Static deployment — no backend; all rendering happens client-side.

## Accessibility & Inclusion

No product-specific accessibility requirement established beyond default web expectations.
