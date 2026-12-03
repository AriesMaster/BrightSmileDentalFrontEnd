# Frontend repository hygiene — 2026-12-03

The repository previously included a second npm installation at its root: 7,644 tracked node_modules files, a minimal package.json declaring Angular 22 platform-browser, and its lockfile. The actual Angular 21.2 workspace is BrightSmileDentalFrontEnd/ and CI builds from that directory. Removed the redundant root installation, added root ignore rules, and retained the actual workspace package manifest and lockfile. Removed an empty user.service.ts placeholder (no search references found; CI is the regression gate). Updated the root README to explain the workspace and installation path.

No dependency upgrades, runtime code or deployment configuration changes. Existing Git history still contains the old files; this is a normal cleanup commit, not a history rewrite. Netlify base-directory/preview verification is required before merge. Larger SCSS consolidation and authentication redesign remain open.

## Authentication stylesheet ownership

Moved the existing login/shared SCSS verbatim into shared/styles/_auth.scss. Both login and registration import the same shared module directly; registration no longer depends on another feature's stylesheet. The original emitted rules and override order are retained by construction. This first step deliberately retains the full legacy shared bundle (including login-specific selectors); pruning and splitting selectors requires browser visual regression testing. No visual redesign intended.

## Release smoke-test fix

Read-only checks of the matching Netlify preview returned HTTP 200 for the homepage but HTTP 404 for direct /login navigation. Added the non-forced SPA fallback in public/_redirects, which Angular copies into the browser output using its existing public asset glob. Static files retain precedence. No API URL or CORS changes. Verify direct navigation and refresh on the new matching preview before merge; preview API CORS remains open.

## Production engineering release — 3 December 2026

Both reviewed applications are deployed. Backend and frontend post-merge CI passed; the backend pre-merge suite reported 37 passing tests (zero failures/skips). Public homepage, mobile login/registration, direct route navigation and services API checks passed. Actual browser smoke tests successfully signed in, loaded role-specific dashboard data and signed out for Admin, Dentist and Patient using public demo accounts.

- [Backend PR #15](https://github.com/AriesMaster/BrightSmileDentalBackEnd/pull/15) · [CI](https://github.com/AriesMaster/BrightSmileDentalBackEnd/actions/runs/47130837935).
- [Frontend PR #13](https://github.com/AriesMaster/BrightSmileDentalFrontEnd/pull/13) · [CI](https://github.com/AriesMaster/BrightSmileDentalFrontEnd/actions/runs/47132260192).
- Extracted appointment policy and service; centralized ProblemDetails errors; atomic password reset consumption and reserved demo identity protection.
- Added PostgreSQL-backed integration tests and appointment date index. Production index and matching EF migration history verified; no fresh backup was taken for this additive migration.
- Render deploys after CI passes, with /health/ready configured. Liveness and readiness returned HTTP 200; readiness initially returned 503 then recovered.
- Frontend: removed redundant tracked root dependencies (7,644 files), consolidated authentication SCSS and fixed Netlify SPA fallback.

Remaining: production mutation and cross-role negative testing, trusted-proxy/account-level throttling (current limits are intentionally shared), JWT storage/revocation, preview CORS, SMTP verification and intermittent readiness/Kerberos library investigation. Public demo business records were not deliberately changed during smoke testing.

[Live application](https://brightsmiledentalfrontend.netlify.app/) · [Case study](https://thabo.netlify.app/brightsmile.html) · [Release verification](https://github.com/AriesMaster/BrightSmileDentalBackEnd/blob/master/docs/RELEASE-VERIFICATION.md) · [Technical debt](https://github.com/AriesMaster/BrightSmileDentalBackEnd/blob/master/docs/technical-debt-review-2026-12-03.md)
