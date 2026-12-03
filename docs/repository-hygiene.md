# Frontend repository hygiene — 2026-12-03

The repository previously included a second npm installation at its root: 7,644 tracked node_modules files, a minimal package.json declaring Angular 22 platform-browser, and its lockfile. The actual Angular 21.2 workspace is BrightSmileDentalFrontEnd/ and CI builds from that directory. Removed the redundant root installation, added root ignore rules, and retained the actual workspace package manifest and lockfile. Removed an empty user.service.ts placeholder (no search references found; CI is the regression gate). Updated the root README to explain the workspace and installation path.

No dependency upgrades, runtime code or deployment configuration changes. Existing Git history still contains the old files; this is a normal cleanup commit, not a history rewrite. Netlify base-directory/preview verification is required before merge. Larger SCSS consolidation and authentication redesign remain open.

## Authentication stylesheet ownership

Moved the existing login/shared SCSS verbatim into shared/styles/_auth.scss. Both login and registration import the same shared module directly; registration no longer depends on another feature's stylesheet. The original emitted rules and override order are retained by construction. This first step deliberately retains the full legacy shared bundle (including login-specific selectors); pruning and splitting selectors requires browser visual regression testing. No visual redesign intended.

## Release smoke-test fix

Read-only checks of the matching Netlify preview returned HTTP 200 for the homepage but HTTP 404 for direct /login navigation. Added the non-forced SPA fallback in public/_redirects, which Angular copies into the browser output using its existing public asset glob. Static files retain precedence. No API URL or CORS changes. Verify direct navigation and refresh on the new matching preview before merge; preview API CORS remains open.
