# Architecture and maintainability

## Findings

1. Production serves from Vercel, but `netlify.toml` and project guidance still describe Netlify. Redirect and header ownership is therefore unclear.
2. `extractDescription` defaults to 160 characters, while Naver's site check recommends 80. Generated metadata has no channel-specific length policy.
3. Locale/category route generation is unconditional, which creates empty indexable pages and invalid content-level hreflang expectations.
4. SEO contracts are not covered by a generated-output verification script.
