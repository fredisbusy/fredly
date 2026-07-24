# Correctness

## Resolved: favicon candidate had a format/metadata mismatch

`src/layouts/Layout.astro` declares `/favicon.ico` first with `sizes="any"`, but
the file is a 128x128 PNG rather than an ICO. The live URL returns 200 and is
crawlable, so this is a compatibility risk rather than proof of the missing
Google favicon. The head now declares the existing 192x192 PNG directly, with
matching type and dimensions.

## Resolved: English home structured data used the Korean description

Non-home pages now use page-local descriptions and types, while `WebSite`
site-name markup is limited to the canonical root.

## Resolved: `/` and `/en/` had the same search title

The screenshot's second result matches `/en/`: its first post date, English bio,
and footer are exactly the displayed snippet. The localized titles and hidden
H1 values are now distinct and topic-specific.
