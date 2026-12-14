# Implementation decisions and release holds

- Use CSS with tokens and shared components, no Tailwind or visual component library. Warm taupe/ivory/charcoal palette follows the owner's latest direction; retain supplied logo colors.
- Display ARu and use central temporary SIT URL https://weaz.me. Product overview has a separate descriptive internal link. No false launch claim.
- Use user-approved interim contact address. The online form is not enabled until delivery and durable throttling are approved; API fails closed.
- All three seeded articles remain drafts until editorial approval. Legal pages are explicitly marked draft; search indexing is disabled and production mode blocked.
- The GitHub repository is public. Do not commit personal records, private source documents, environment secrets, or unpublished product screenshots without approval.
- Dependency install, lockfile, browser screenshots, full CSP/production build verification, hosting and contact integration remain open; not production ready.
