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

## V3 review changes

- Navbar links target homepage sections, retaining standalone detail routes via content and footer links. This fixes the reported inability to scroll back to the hero after choosing a navbar item. Brand links directly to the homepage hero.
- Use a transparent, cropped, optimized derivative of the supplied Soteria logo; use a single-line wordmark and subtle hover scaling.
- Correct the supplied interim contact email across the site and examples; migrate the known mistyped preview value if configured. No other contact details were provided.
- Original SVG hero sculpture uses the logo's sweeping form and forest/taupe/ivory palette; no third-party assets or new dependencies. Decorative motion respects reduced-motion preferences.

## V4 editorial refinement

- Retain the existing hero sculpture; remove numbered hero labels and add a quiet typographic signature. Enrich the homepage, about, product profile, perspectives and contact copy without new marketing claims, fake metrics, or changing editorial/legal publication gates.
- Replace the header brand's native internal anchor with Next Link to resolve the prior no-html-link-for-pages lint failure; homepage section destinations remain unchanged.

## Main-branch brand metadata correction

- Add multi-size favicon, PNG icon and Apple touch icon generated from the supplied transparent Soteria logo; share cards use the same brand mark with ivory and sage. Use the stable Vercel corporate origin for main metadata, and the generated Vercel URL for previews when SITE_URL is not explicitly set. Keep preview indexing and legal gates in place.

## Vercel hosting migration

- Owner selected Vercel and confirmed the project domain https://soteria-three.vercel.app. Remove the previous host configuration and adapter; no new dependencies. Preserve Next.js server routes, favicon/share assets, contact address, ARu SIT URL and visual identity.
- Maintain the no-index release gate until business launch approvals. Confirm the hosting plan permits commercial use. Disconnect any former hosting integration through its dashboard if it remains connected; repository changes do not revoke external integrations.
