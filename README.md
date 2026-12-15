# Soteria Genesis

Corporate website for Soteria Genesis Limited. **Exist to Excel.**

JavaScript, Next.js App Router, React, CSS, repository-managed MDX. No CMS, account system or database. ARu is the product label; its temporary SIT destination is https://weaz.me.

## Local development

Requires Node.js 22+. Run `npm install` then `npm run dev`. Open http://localhost:3000. Copy .env.example to .env.local if you need configuration overrides. Run `npm run lint`, `npm test`, `npm run build`, then install Playwright browsers via `npx playwright install chromium` and run `npm run test:e2e`.

The initial coding environment could not access npm; the lockfile and dependency compatibility must be verified and committed before merge. No tests or production build have been claimed as passed.

## Dependencies

Next/React/React DOM are core. MDX loader/react/Next adapter implement the approved editorial workflow. ESLint/Next config, Playwright and axe-core are dev tooling. No UI, animation, analytics or email library has been added.

## Configuration and release

- NEXT_PUBLIC_ARU_URL: temporary SIT URL defaults to https://weaz.me. Replace with verified official product URL before production.
- SITE_URL: verified origin for metadata and sitemap. Preview may use VERCEL_URL.
- CONTACT_TO_EMAIL: supplied interim inbox, configurable. Direct mailto works without a backend provider. Form submission endpoint returns 503 until transactional delivery and durable throttling are approved.
- SITE_RELEASE: preview by default, no indexing. Production is blocked in source pending the release checklist. Do not remove the gate until reviewed.
- Approved logo derivative in public/images/soteria-logo.webp; upload original higher-resolution variants as needed. See public/images/aru/README.md for screenshot slots.
- Articles: add a trusted MDX file in src/content/articles with the documented JSON metadata first line; scripts/articles.mjs validates and generates the static registry. Set draft to false only after human editorial approval. Drafts do not render publicly.

## Deployment

Connect the GitHub repository to an approved Next.js-compatible host and create a branch preview. Commercial use of free hosting must be checked before activation. Set SITE_URL to the preview origin when known. Production release requires domain, approved legal text and statutory disclosures, verified contact delivery, ARu official URL, test and accessibility evidence, and explicit authorization. Roll back to the last known-good deployment through the hosting dashboard.
