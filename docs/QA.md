# QA evidence and remaining release gates

Initial review: source authored and committed via GitHub connector. Local npm and git network access failed DNS resolution. No dependency installation, production build, browser run, Lighthouse result, real delivery or accessibility certification has been established in the coding environment.

Run npm install and commit the generated lockfile, then use npm ci for reproducible checks. npm test runs built-in unit checks. npm run build must pass. npm run lint must pass. Install Chromium via npx playwright install chromium; npm run test:e2e exercises routes, links, fallback, menus, reduced motion and axe smoke tests. Review npm audit and resolve critical findings before merge. Review actual responsive UI at 320, 375, 768, 1024 and 1440 px. Manual keyboard/screen-reader testing, visual evidence, Article structured data and SEO previews, operational contact form delivery with durable throttling, legal approval and preview hosting remain release gates.

## Editorial process

Each MDX file starts with a single line: export const metadata = { ...valid JSON... }. Required keys: title, slug, description, date (null while unapproved; YYYY-MM-DD on publication), category (Ideas / From Soteria / Building), author (Soteria Genesis), draft (boolean). Publish only after approval. Never commit untrusted MDX. Use ProductLink for ARu references. The generator excludes drafts before static page generation.
