# Brand assets and documentation

This repository has no Storybook or component-catalog infrastructure, so no new runtime dependency was introduced.

The reusable visual reference is the semantic token block in `src/styles/global.css`, supported by:

- `public/images/brand-mark.svg`: compact F monogram
- `public/images/logo.svg`: by Fred wordmark lockup
- `public/images/ogp-large.svg`: 1200×630 social composition
- `public/images/ogp.svg`: square social composition
- generated PNG, favicon, Apple touch, and Android PWA variants

Brand rule: pale teal is reserved for dark surfaces; darker teal is used for interactive text on paper surfaces. Category colors communicate taxonomy only and always use their paired foreground.

## MDX callout contract

Use a visible label because tone must never be communicated by color alone:

```mdx
<aside class="callout" data-tone="warning">
  <strong>주의</strong>
  <p>운영 환경에서 실행하기 전에 백업을 확인하세요.</p>
</aside>
```

Supported tones are the default info tone plus `success`, `warning`, `danger`, and `special`. This is a CSS foundation and does not add a Markdown parser extension.
