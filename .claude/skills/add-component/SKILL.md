---
name: add-component
description: Add a component to the shared design system (shared/design-system) from the Figma library. Use when the user asks for a new shared component, or says /add-component.
---

# Add component

Only for components that belong in the shared library. Never use this for one prototype's special case.

1. **Source.** Get the Figma link for the component (APP - Component Lib). Use the `figma:figma-design-to-code` skill. Ask for the link if missing.
2. **Check what exists.** Look in `shared/design-system/src/components/` and the existing tokens. Reuse tokens and composite existing components. Do not invent tokens, variants or states that aren't in Figma. If something is missing, ask.
3. **Implement** in `shared/design-system/src/components/<Name>/` as `<Name>.tsx` plus a CSS Module, following `Button/`. Allow only the prop combinations that exist in Figma, and let TypeScript reject the rest. Use native `:active`, `:focus-visible` and `disabled` for pressed, focused and disabled. Export it from `src/index.ts`.
4. **Showcase and docs.** Add a section with an `id` in `projects/design-system-showcase/src/App.tsx` and an entry with the same `id` in `src/Overview.tsx`. Add the component to the README table in `shared/design-system/README.md`.
5. **Verify.** `corepack pnpm --filter design-system-showcase build`, then compare every variant and state with Figma in the browser.
