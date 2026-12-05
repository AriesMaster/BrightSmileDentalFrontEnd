# Public-page motion

Scope: Home, Services and About only. Existing navigation, wording, booking, authentication and API behavior are unchanged. The centered homepage hero is retained, with decorative rings and staggered entrances. Services and About use native viewport-timeline reveals where supported and static content elsewhere; fine-pointer hover effects are optional. All new timed animations are finite; reduced-motion users receive static content, no hover lift, and no animated entrance. No third-party package or JavaScript scroll listener is required.

## Review checklist

- Angular CI build and test suite pass.
- Netlify preview: navigate Home → Services → About; verify entry effects replay, content and CTAs remain available, scroll reveals work in a supporting browser, and direct route refresh works.
- Desktop and mobile: check no horizontal overflow, readable contrast, and no obstructed buttons.
- Emulate prefers-reduced-motion: reduce: all new movement disabled. Keyboard: tab to CTAs; motion must not hide focus.
- Verify static fallback in browsers without view timelines.
- No production merge until preview/CI review. No claim of visual verification until actual browser checks.

## Second motion pass

The three main headlines now use a reusable Angular TypeScript typewriter component, which computes per-character delays and preserves word wrapping and layout. Full heading names are available to assistive technology from the start. CSS handles the finite reveal and caret; reduced-motion mode renders the complete headline immediately. A reusable opt-in pointer directive updates bounded tilt/offset CSS variables via requestAnimationFrame outside Angular, removes listeners and cancels frames on destruction, and ignores touch/reduced-motion input. Added route-entry fades, refined public navigation underline and aria-current semantics, pointer-responsive homepage rings and 3D card depth. No real cross-route exit transition or backend changes. Unit tests cover headline segmentation, accent and character delays. Verify preview playback, keyboard navigation, mobile wrapping, no horizontal overflow and reduced-motion before merging.

## Timing and initial-load correction

Owner preview feedback: 43ms typing felt rushed, and navbar/footer appeared before the homepage. Character spacing is now 90ms with a 90ms inter-word pause and 300ms start delay (roughly 3.6 seconds for the Home heading). Removed competing heading and route fades; supporting copy and CTAs remain immediately readable. Home is eagerly loaded; remaining routes remain lazy. The shell reserves the viewport and suppresses header/footer visibility until first router activation. Added a shell state regression and updated typewriter timing regression. Verify fresh-load appearance and typing on the updated preview before merge.

## Owner review: remove typed headlines

The owner rejected the typewriter treatment. The original static semantic H1 headings have been restored across Home, Services and About, and the unused typewriter component and its tests removed. Keep the existing geometric animation, scroll reveals, pointer depth and initial route shell correction. No new headline entrance effect or route fade. Preview and CI checks remain required.
