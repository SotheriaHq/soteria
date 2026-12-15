# QA evidence and remaining release gates

Initial review: source authored and committed via GitHub connector. Local npm and git network access failed DNS resolution. Local execution remains limited; GitHub Actions provides build, browser and axe evidence separately. Lighthouse, real delivery and full accessibility certification have not been established.

Run npm install and commit the generated lockfile, then use npm ci for reproducible checks. npm test runs built-in unit checks. npm run build must pass. npm run lint must pass. Install Chromium via npx playwright install chromium; npm run test:e2e exercises routes, links, fallback, menus, reduced motion and axe smoke tests. Review npm audit and resolve critical findings before merge. Review actual responsive UI at 320, 375, 768, 1024 and 1440 px. Manual keyboard/screen-reader testing, visual evidence, Article structured data and SEO previews, operational contact form delivery with durable throttling, legal approval and confirmation of the business hosting plan remain release gates.

## Editorial process

Each MDX file starts with a single line: export const metadata = { ...valid JSON... }. Required keys: title, slug, description, date (null while unapproved; YYYY-MM-DD on publication), category (Ideas / From Soteria / Building), author (Soteria Genesis), draft (boolean). Publish only after approval. Never commit untrusted MDX. Use ProductLink for ARu references. The generator excludes drafts before static page generation.

## Hosting migration checks

Verify the Vercel production domain and preview status against the merged commit; check canonical metadata and sitemap URLs, favicon and Open Graph responses, robots no-index behavior, and unchanged ARu destination https://weaz.me. Vercel dashboard: https://vercel.com/soteria-genesis/soteria. Current corporate URL: https://soteria-three.vercel.app.
