# Component implementation

- **Header:** Midnight Teal wordmark treatment, locale-aware home link and labels, visible focus states.
- **CategoryMenu:** locale-aware routes and active state, 44px targets, narrow-screen horizontal scrolling without page overflow.
- **PostCard:** semantic heading level, raised hover/focus surface, contained focus treatment, reduced-motion support.
- **CategoryLabel:** soft category background with dedicated accessible foreground.
- **Bio and Footer:** elevated personal-brand module and readable secondary text/icons.
- **BlogPost and About:** calm paper surface, teal editorial markers, accessible prose links, quotes, tables, inline code, and code blocks.
- **Fredly theme pass:** syntax-color hero rail, blue-to-purple heading marker, purple inline code, blue tables, and Fredly-native code highlighting.
- **Callout foundation:** `.callout` plus `data-tone="success|warning|danger|special"` maps semantic messages to accessible reading-surface pairs.
- **PostNavigation and TOC:** surface-aware text and focus colors; localized labels; reduced-motion scrolling.
- **Giscus:** locale follows the article language while retaining pathname mapping.

The component state contract is consistent: default, hover, focus-visible, and current states never rely on color alone.
