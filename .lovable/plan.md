# Pricing section refresh

## What will change
- Update the three package cards to match the supplied terms while retaining the existing prices and 200-photo Premium allowance.
- Present all requested additional services, volume tiers, and monthly partnership details below the packages.
- Keep the existing navigation, contact form, contact links, SEO structure, and charcoal/orange styling; link quote actions to the current custom enquiry form.

## Technical details
- Keep package and pricing data shared in `src/lib/8pix.ts`, and render the updated sections through the existing `PackagesSection` used on the home and packages pages.
- Update product descriptions to remove retired bundled extras, add responsive styles, and extend pricing tests for exact package terms and volume tiers.
- Verify tests, the current preview on desktop and mobile, enquiry links, and the latest build status. No production deployment or deployment configuration changes are included.