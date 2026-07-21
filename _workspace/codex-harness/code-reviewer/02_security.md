# Security

No blocking security issue was found in the reviewed SEO surface.

- Pages emit `index, follow` intentionally.
- `robots.txt` is not used as an access-control mechanism.
- Live HTTPS responses include HSTS.

Residual risk: deployment headers are controlled by Vercel while the repository documents Netlify configuration, so the checked-in header policy is not proven to be the live source of truth.
