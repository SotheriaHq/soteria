# Implementation decisions and release holds

- Use CSS with tokens and shared components, no Tailwind or visual component library. Warm taupe/ivory/charcoal palette follows the owner's latest direction; retain supplied logo colors.
- Display ARu and use central temporary SIT URL https://weaz.me. Product overview has a separate descriptive internal link. No false launch claim.
- Use user-approved interim contact address. The online form is not enabled until delivery and durable throttling are approved; API fails closed.
- All three seeded articles remain drafts until editorial approval. Legal pages are explicitly marked draft; search indexing is disabled and production mode blocked.
- The GitHub repository is public. Do not commit personal records, private source documents, environment secrets, or unpublished product screenshots without approval.
- Dependency install, lockfile, browser screenshots, full CSP/production build verification, hosting and contact integration remain open; not production ready.

## UI refinement for review

- Retain the existing hero concept; improve type, navigation and shared UI compositions. Warm ivory and taupe lead into muted sage and forest green derived from the supplied logo. Color transitions are local, not applied to every surface.
- Manrope variable, SIL Open Font License 1.1, retrieved from google/fonts ofl/manrope and self-hosted with Next's existing local font loader; license in fonts/OFL-Manrope.txt. Meta's Optimistic is inspiration only, not copied. No new package dependency or external font requests.
- Use native CSS transitions and progressive scroll-linked reveal with reduced-motion overrides. Product placeholders remain truthful, and editorial/contact release holds are unchanged.
