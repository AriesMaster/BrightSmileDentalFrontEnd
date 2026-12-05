# Public-page motion

Scope: Home, Services and About only. Existing navigation, wording, booking, authentication and API behavior are unchanged. The centered homepage hero is retained, with decorative rings and staggered entrances. Services and About use native viewport-timeline reveals where supported and static content elsewhere; fine-pointer hover effects are optional. All new timed animations are finite; reduced-motion users receive static content, no hover lift, and no animated entrance. No third-party package or JavaScript scroll listener is required.

## Review checklist

- Angular CI build and test suite pass.
- Netlify preview: navigate Home → Services → About; verify entry effects replay, content and CTAs remain available, scroll reveals work in a supporting browser, and direct route refresh works.
- Desktop and mobile: check no horizontal overflow, readable contrast, and no obstructed buttons.
- Emulate prefers-reduced-motion: reduce: all new movement disabled. Keyboard: tab to CTAs; motion must not hide focus.
- Verify static fallback in browsers without view timelines.
- No production merge until preview/CI review. No claim of visual verification until actual browser checks.
