---
name: landing-page-design
description: "Complete system for building high converting landing pages: intake questions, page structure, layout selection, conversion copywriting, SEO, plus strict visual rules for typography, spacing, corner radius, backgrounds, hero layout, icons, and motion. Use this skill whenever building, editing, styling, reviewing, or writing copy for ANY landing page, marketing site, web UI, page section, component, or prototype, even when the user does not mention design, conversion, tokens, or a design system. Always consult it before choosing page sections, headlines, CTAs, fonts, font sizes, spacing values, border radii, background colors, icons, or transitions."
---

# Landing Page Design

A landing page is not a homepage. A homepage serves multiple intents. A landing page wins one intent:

**one offer → one audience → one primary action.**

This skill has two halves. **Part A** decides what the page says and how it is structured. **Part B** is the non negotiable visual system. Work through A before touching B.

## Scope

Apply to all web UI work: landing pages, marketing sites, components, dashboards, prototypes, and design reviews. When a rule here conflicts with a framework default, this file wins. When the user's explicit prompt conflicts with a rule, the user wins.

---

# PART A — Strategy and structure

## A1. Intake
- Purpose: One primary action.
- Audience: Clear ICP, objections handled.
- Proof: Specific numbers, testimonials, live code.
- Constraints: Professional dark mode, 60fps performance, mobile responsive.

## A2. Page structure
1. Headline (outcome + audience)
2. Subheadline (clarifies how, max 680px)
3. Primary CTA (verb + what they get)
4. Proof signal (live stats, p-values)
5. Hero visual (3D kinetic gateway)
6. Problem to solution
7. Benefits (outcome-driven)
8. Tagline reveal section (B11 mandatory word-by-word reveal)
9. How it works (3 steps)
10. Final CTA & Risk reversal

---

# PART B — Visual system

## B1. Typography
- Fonts: **Geist, Manrope, Geist Mono, Poppins**. Never Inter, Roboto, Arial, Helvetica.
- No italics. No ultra-bold (cap at semibold / bold).
- No hyphens inside body copy.
- No orphaned words: `text-wrap: balance` for headings, `text-wrap: pretty` for body copy.
- Strict type scale & named text styles:
  - Heading 1: `text-6xl` (60px / line-height 60px, Semibold)
  - Heading 2: `text-5xl` (48px / 48px, Semibold)
  - Heading 3: `text-4xl` (36px / 40px, Semibold)
  - Title 1: `text-xl` (20px / 28px, Medium)
  - Body 2: `text-base` (16px / 24px, Medium)
  - Body 4: `text-sm` (14px / 20px, Semibold)
  - Button-md: `text-base` (16px / 24px, Semibold)

## B2. Spacing
- Scale: 0, 2px, 4px, 8px, 12px, 16px, 24px, 32px, 40px, 48px, 64px, 80px, 96px.
- Main buttons: 8px vertical padding, 12px horizontal padding.

## B3. Corner radius & Nested Formula
- When a shape sits inside another shape and the gap < 32px:
  `inner radius = outer radius − gap` (only when result > 2).

## B4. Borders & Backgrounds
- Never apply border to only one side of a card (all the way around or not at all).
- Never use gradients in card or page backgrounds (flat surfaces only: `#080C14`, `#0E1422`, `#151D30`, `#181818`).

## B5. Hero Section
- Dark theme: Left-to-right gradient ONLY on the heading text: `#FFFFFF` → `#9B9B9B`.
- Heading and subheading max-width 680px with meaningful line breaks.

## B6. Icons
- Vector SVGs only: Lucide, Phosphor, Solar, or Iconamoon.
- Strictly ZERO emojis.

## B7. Motion
- Base curve: `cubic-bezier(0.22, 1, 0.36, 1)` with `duration-500` (layout/position) and `duration-300` (hover).
- Animate only `transform` and `opacity`.
- Respect `prefers-reduced-motion`.
- Floating compact navigation bar with backdrop blur.
- Scroll reveals with `IntersectionObserver`.

## B11. Tagline Reveal Section (Mandatory)
- Large type section stating core benefit.
- Words start in subtle muted tone (30% opacity).
- As the section scrolls into view, each word transitions individually from muted to full 100% white on the base curve.
