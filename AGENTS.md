# Portfolio development

- Keep the editorial page scrollable without JavaScript. Use sticky, single-click anchor navigation for About, Projects, Skills, Certificates and Contact. Work history stays hidden until populated.
- Maintain the canonical sections, project data, skills, certificates, contact links and dialogue in `src/game/sections.ts`. Render the page in `Topic.astro` and share section bodies with the overlay through `TopicContent.tsx`. Keep a clear empty state for certificates.
- Use Space Grotesk, charcoal, white and subtle orbits. Put the real 4:5 headshot in `src/assets/profile.jpg` (800 × 1000 or larger, top-centered crop). Reserve the frame before load and show the icon when absent. Keep Pixelify Sans and pixel sprites in Battle mode. Keep four transparent 32 × 32 frames per 128 × 32 strip with a readable first frame.

## Battle mode

- Keep `closed`, `battle` and `detail` mutually exclusive in `Portfolio.tsx`. Use a native modal dialog. Keep the page inert via showModal() and explicitly mark inactive panel contents inert. Keep the return button outside the inert subtree.
- Only Battle mode uses two-step selection. Click, tap or arrow to arm one topic. A second activation or Enter on that topic confirms once. Use the two native click events for double-clicks. Cancel stale dialogue timers on skip, selection, return and dismissal.
- Pan the battle panel behind the detail card. Keep the exposed panel clickable on desktop and a visible return button on mobile. Return restores command focus without changing the turn. Escape, backdrop click, outside scroll and close buttons dismiss the entire overlay and restore trigger focus.

## Reusable standards for future projects

- Use `$frontend-design` and `$ui-ux-pro-max` for hierarchy and responsive layouts, `$tailwind-design-system` for v4 tokens and `$vercel-react-best-practices` for isolated state and effect cleanup.
- Use `$web-design-guidelines` for contrast, visible focus, labels, inert layers and keyboard access. Lock background scrolling, contain panel overscroll and dismiss only on gestures originating on the backdrop.
- Follow `$emil-design-eng` for interruptible transform and opacity transitions with a custom ease-out. Preserve all actions under reduced motion and disable movement.
- Run `npm run build` and check Astro and TypeScript diagnostics. Use `$playwright-cli` or Playwright against production at 1440×900 and 390×844. Check deep links, mouse, hover, touch, keyboard, double-click, turn counts, dialogue, scrolling, dismissal, focus, reduced motion, assets, layout shift, console errors and horizontal overflow.
