# Frontend repository hygiene — 2026-12-03

The repository previously included a second npm installation at its root: 7,644 tracked node_modules files, a minimal package.json declaring Angular 22 platform-browser, and its lockfile. The actual Angular 21.2 workspace is BrightSmileDentalFrontEnd/ and CI builds from that directory. Removed the redundant root installation, added root ignore rules, and retained the actual workspace package manifest and lockfile. Removed an empty user.service.ts placeholder (no search references found; CI is the regression gate). Updated the root README to explain the workspace and installation path.

No dependency upgrades, runtime code or deployment configuration changes. Existing Git history still contains the old files; this is a normal cleanup commit, not a history rewrite. Netlify base-directory/preview verification is required before merge. Larger SCSS consolidation and authentication redesign remain open.
