# Website reference

[package-landing-docs](https://github.com/samline/package-landing-docs) owns the shared design, components and behavior. Follow its [adaptation guide](https://github.com/samline/package-landing-docs/blob/main/ADAPTATION.md). Use this package for API behavior, examples, integration details and branding.

Run `bun run check:design` from this website directory. The local `design-reference.json` records the template baseline and reviewed fingerprints. Compare changes with the current template and verify Home, Examples and Docs before updating any fingerprint. Keep common fixes in the template first.

## Notify integration

Keep the active docs link reachable in the scrollable mobile Drawer. Validate redirects and the source-to-article map when changing documentation.
