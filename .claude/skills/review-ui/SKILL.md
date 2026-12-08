---
name: review-ui
description: Review a prototype's UI for design-system consistency and quality. Use when asked to review, audit or check a prototype's UI, or says /review-ui. Reports only, does not change code.
---

# Review UI

Read-only. Report findings and let the user decide what to fix.

1. Identify the prototype (`projects/<name>`) and read its `src/`.
2. Check against `docs/design-system.md` and the root `CLAUDE.md`:
   - Hardcoded colors, sizes, radii, shadows or font values where a token exists (grep `#`, `px`, `rgb(` in the prototype's CSS and inline styles).
   - Hand-built UI where a design-system component exists.
   - Variants or states the design system doesn't define.
   - Any change to `shared/design-system/` made for this prototype, and imports from other projects.
   - Layout and spacing, and fit at 390px and at the desktop frame.
   - Visual match with Figma, if a link is given (`get_screenshot`), compared with a browser screenshot.
3. Report as a short list: file and line, what's wrong, the token or component to use. Rank by severity. Say what you did not check.
