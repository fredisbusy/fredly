# Rebrand implementation scope

## Goal

Rebrand the Astro developer blog as **by Fred — The Gradient of Logic** with a coherent Midnight Teal system while preserving every existing route and feature.

The follow-up theme pass aligns the blog with Fred's local Fredly VS Code theme. The editor palette is translated into an editorial system rather than copied across every surface.

## Implemented surfaces

- Global primitive and semantic color tokens
- Header, category navigation, post cards, biography, footer
- Home, category, article, About, and post-navigation surfaces
- Korean and English navigation, labels, comments, and reading-time copy
- Favicons, PWA icons, wordmark, brand mark, and social preview images
- Fredly custom Shiki theme, syntax-color category badges, callout foundations, and OGP syntax rail
- Keyboard focus, skip navigation, reduced motion, and narrow-screen overflow

## Constraints

- Preserve the dark engineering-oriented shell and light long-form reading surface.
- Keep existing content and route structure intact.
- Meet WCAG AA contrast for normal text and provide non-color interaction cues.
- Verify with Astro production build, generated-link scan, and rendered browser checks.
