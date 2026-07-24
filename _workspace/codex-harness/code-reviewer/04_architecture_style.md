# Architecture and Style

## Resolved: generic category descriptions invited snippet rewriting

Category metadata only says that related posts can be found. With no visible
category introduction, Google selects the shared bio and footer instead. Add a
specific visible introduction that matches a category-specific meta description.
Shared footer text and listing dates are excluded from snippet generation.

## Resolved: `WebSite` schema was emitted on all non-article pages

Site-name markup is centered on the home page. Category/listing pages now use
`CollectionPage`, About uses `AboutPage`, and other pages use `WebPage`.

## Resolved: author identity was inconsistent

The meta author now uses the shared `AUTHOR_NAME` value, matching visible and
structured branding.
