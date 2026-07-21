# SEO review summary

## Priority findings

- Medium: Introduce an 80-character Naver-oriented description policy. The home is 97 characters and 25 of 27 post descriptions exceed 80 characters.
- Medium: Stop indexing and advertising three empty English category routes, or generate them only when translated content exists.
- Medium: Reconcile Vercel as the live deployment source of truth with the remaining Netlify configuration and documentation.
- Low: Reuse the HTML description fallback in RSS, add RSS discovery metadata, restore the lint dependency chain, and add a generated-output SEO verification command.

## Confirmed healthy

- HTTPS home: 200
- HTTP to HTTPS: one permanent 308 hop
- robots.txt: 200 text/plain and crawl allowed
- sitemap: 39 URLs, all checked URLs returned 200
- generated canonical URLs: one per content page and aligned with `blog.byfred.io`

## Verification

- Audit baseline: `pnpm build` passed with 39 pages; `pnpm lint` failed because ESLint dependencies were missing.
- Remediation: descriptions are capped at 80 characters, empty English categories are omitted, RSS descriptions use the HTML fallback, structured data is page-specific, and Vercel is the documented deployment target.
- Final `pnpm verify`: passed with lint, a 36-page build, and generated SEO contract checks.
