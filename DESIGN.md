---
brand: "OpenHealth Inc. (株式会社 OpenHealth)"
version: "2026.12"
aesthetic: "Clinical Precision × Modern Software Engineering (Stripe / Vercel / Linear / LayerX hybrid)"
tokens:
  colors:
    canvas: "#FAFAFC"
    surface: "#FFFFFF"
    surface-subtle: "#F2F4F8"
    obsidian: "#090D16"
    obsidian-elevated: "#111827"
    ink: "#0B1220"
    ink-secondary: "#344054"
    ink-muted: "#667085"
    cobalt: "#175CD3"
    cobalt-hover: "#1849A9"
    cobalt-tint: "rgba(23, 92, 211, 0.06)"
    cobalt-border: "rgba(23, 92, 211, 0.20)"
    emerald: "#059669"
    emerald-tint: "rgba(5, 150, 105, 0.08)"
    crimson: "#DC2626"
    crimson-tint: "rgba(220, 38, 38, 0.08)"
    hairline-light: "rgba(15, 23, 42, 0.08)"
    hairline-dark: "rgba(255, 255, 255, 0.10)"
  typography:
    font-sans: "var(--font-geist-sans), 'Hiragino Sans', 'Hiragino Kaku Gothic ProN', 'Noto Sans JP', sans-serif"
    font-mono: "var(--font-geist-mono), ui-monospace, SFMono-Regular, Menlo, monospace"
    hero-display:
      size: "clamp(2.25rem, 3.6vw, 3.5rem)"
      weight: 800
      lineHeight: 1.22
      tracking: "-0.025em"
    section-heading:
      size: "clamp(1.65rem, 2.5vw, 2.25rem)"
      weight: 800
      lineHeight: 1.28
      tracking: "-0.02em"
    eyebrow-mono:
      size: "0.75rem"
      weight: 600
      tracking: "0.08em"
      uppercase: true
    body:
      size: "1rem"
      weight: 400
      lineHeight: 1.7
  radii:
    sm: "6px"
    md: "10px"
    lg: "14px"
    pill: "9999px"
  shadows:
    whisper: "0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px -4px rgba(15, 23, 42, 0.05)"
    device: "0 20px 48px -12px rgba(9, 13, 22, 0.22), 0 0 0 1px rgba(15, 23, 42, 0.08)"
---

# OpenHealth Design System (`DESIGN.md`)

This document is the normative design specification for `openhealth.co.jp` and its flagship enterprise service `AppRescue 2027`. Every page and component must follow these tokens and guardrails strictly.

## 1. Brand Positioning & Visual Register
OpenHealth Inc. is led by a physician-scientist and software engineer (MD, Harvard MPH, Osaka University AI PhD) shipping real consumer iOS apps (`Plates`, `ねんねびより`) and enterprise mobile maintenance solutions (`AppRescue`).
- **Register:** Institutional clinical trust meets elite developer tooling (Vercel / Linear structural clarity + Stripe financial trust + SmartHR/LayerX Japanese B2B legibility).
- **Squint Test:** Every viewport must have ONE dominant dark-ink (or white-on-obsidian) headline or tabular figure, framed by crisp `1px` architectural hairlines and generous breathing room.

## 2. Strict Anti-AI-Slop Guardrails (Banned Patterns)
- **NO rainbow or cyan-to-teal gradient hero backgrounds.** Use `#FAFAFC` architectural paper or `#090D16` obsidian dark engineering surfaces with subtle `1px` blueprint grid lines (`3%` alpha).
- **NO `background-clip: text` gradient headlines.** Headlines are solid `#0B1220` on light or `#F8FAFC` on obsidian.
- **NO heavy blurred drop-shadows (`shadow-2xl`) or bouncy toy hover transforms (`hover:scale-105` / `hover:scale-110`).** Elevate via `1px` hairline borders, subtle surface contrast (`#FAFAFC` vs `#FFFFFF`), and `shadows.whisper`.
- **NO single-character Japanese orphan wraps (`ロッ / ク`, `書」`).** Enforce `word-break: auto-phrase` and intentional line-break units on display headings.
- **NO unaligned proportional numbers in metrics, pricing, dates, or pixel specs.** Every number, price (`¥0`, `¥29,800`), countdown (`105日`), SDK version (`iOS 27.1`), and resolution (`1398×2034`, `2007×2853`) MUST use `font-mono` or `font-variant-numeric: tabular-nums`.

## 3. Color Discipline
- **Single Primary Action Color:** OpenHealth Cobalt (`#175CD3`) is reserved for primary interactive CTAs, active simulator tabs, and index eyebrows.
- **Semantic Accents Only:**
  - Verification Emerald (`#059669`): Store-approval guarantee badges, passed CI checks, zero-yen risk-reversal pills.
  - Compliance Crimson (`#DC2626`): April 2027 store update-block alerts and foldable crease/safe-area collision markers.

## 4. Layout & Component Architecture
- **Asymmetric Hero Split:** 7:5 desktop grid pairing authoritative left-aligned value proposition with a live right-hand engineering artifact (interactive iPhone Duo folding simulator or shipped iOS app showcase).
- **Bento Hairline Grids:** Group capabilities and architectural comparisons inside `1px solid rgba(15, 23, 42, 0.08)` containers with crisp internal `divide-y` / `divide-x` hairlines.
- **Authentic Product Proof:** Frame real App Store screenshots (`Plates`, `ねんねびより`) inside precision hardware bezels with real version badges and direct App Store links. Never use fake stock illustrations.
