# Accessibility and functional verification

## Implemented

- Added a localized skip link and focusable `#main-content` target to every main page layout.
- Added a visually hidden home-page h1 and changed post-card headings to h2.
- Split light/dark muted, link, and focus tokens; replaced failing category color pairs.
- Added keyboard-equivalent focus states and global `:focus-visible` treatment.
- Added `prefers-reduced-motion` handling for CSS and TOC scrolling.
- Localized English header/category routes, read time, post navigation, comments label, and Giscus language.
- Restricted English listings to genuine English translations and localized their metadata and Bio copy.
- Kept page-level horizontal overflow at zero at 320px; the category list scrolls inside its own region.
- Corrected decorative About avatar alt text and generated correctly sized PWA icons.
- Removed nested About email anchors, selected a high-contrast Shiki theme, and stopped declaring transparent icons as maskable.
- Verified all four dark category pairs at 4.83:1 or greater. Hover does not brighten the backgrounds.
- Preserved Fredly code colors on `#263238`; the adjusted comment color is 6.90:1 and every generated syntax foreground meets AA.

## Verification matrix

- Desktop: Korean home and article; English home and article.
- Narrow screens: 390px and 320px home/article layouts.
- Keyboard: skip-link reveal and target navigation.
- Content: code-block overflow, all generated Fredly syntax colors, and callout foreground/background pairs.
- Routes: Korean/English category links and active state.
- SEO/assets: canonical URLs, social preview image, favicon/PWA assets.
- Legacy domain: live `fredly.dev` root and article paths preserve their path in a `308` redirect to `blog.byfred.io`.

The repository has an ESLint configuration but does not declare/install its required ESLint packages, so `pnpm lint` cannot execute in the current dependency graph. Astro's TypeScript-aware production build is the available static verification path.
