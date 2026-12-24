# Soteria Genesis

Corporate website for Soteria Genesis Limited. **Exist to Excel.**

JavaScript, Next.js App Router, React, CSS, repository-managed MDX. No CMS, account system or database. ARu is the product label; its temporary SIT destination is https://weaz.me.

## Local development

Requires Node.js 22+. Run `npm install` then `npm run dev`. Open http://localhost:3000. Copy .env.example to .env.local if you need configuration overrides. Run `npm run lint`, `npm test`, `npm run build`, then install Playwright browsers via `npx playwright install chromium` and run `npm run test:e2e`.

GitHub Actions runs installation, lint, unit tests, production compilation, Playwright and axe smoke checks. The lockfile still needs to be committed for reproducible installs.

## Dependencies

Next/React/React DOM are core. MDX loader/react/Next adapter implement the approved editorial workflow. ESLint/Next config, Playwright and axe-core are dev tooling. No UI, animation, analytics or email library has been added.

## Configuration and release

- NEXT_PUBLIC_ARU_URL: temporary SIT URL defaults to https://weaz.me. Replace with verified official product URL before production.
- SITE_URL: optional verified HTTPS origin override. The main branch uses https://soteria-three.vercel.app by default; Vercel previews use VERCEL_URL.
- CONTACT_TO_EMAIL: supplied interim inbox, configurable. Direct mailto works without a backend provider. Form submission endpoint returns 503 until transactional delivery and durable throttling are approved.
- SITE_RELEASE: preview by default, no indexing. Production is blocked in source pending the release checklist. Do not remove the gate until reviewed.
- Approved logo derivative in public/images/soteria-logo.webp; upload original higher-resolution variants as needed. See public/images/aru/README.md for screenshot slots.
- Articles: add a trusted MDX file in src/content/articles with the documented JSON metadata first line; scripts/articles.mjs validates and generates the static registry. Set draft to false only after human editorial approval. Drafts do not render publicly.

## Deployment

Vercel is the selected host. Project: https://vercel.com/soteria-genesis/soteria. Current corporate review URL: https://soteria-three.vercel.app. Connect the existing GitHub repository with production branch main, framework Next.js, and the Node.js 22 runtime. Vercel handles server routes natively. Branch pushes and merges trigger deployments when Git integration is active. No Netlify-specific adapter is required.

Keep SITE_RELEASE=preview (or unset) until the legal, editorial, contact and product URL release gates are approved. Vercel's Production environment is a deployment target, not approval to index or publicly launch the business website. The Hobby plan is for personal/non-commercial use; confirm a suitable business hosting plan before commercial launch. Rollback and deployment controls are in the Vercel dashboard.

## Editorial review previews

Articles with `draft: true` remain excluded from the public registry and sitemap. Vercel PR preview builds and Netlify deploy-preview builds show them with explicit editorial-review labels and no-index metadata. For local review, run `EDITORIAL_PREVIEW=1 npm run build` and then `npm run start`. The canonical host build excludes drafts, even if the local review flag is accidentally set; approving publication still requires a deliberate change to the article's draft flag and publication date. Never treat a preview as editorial approval.
