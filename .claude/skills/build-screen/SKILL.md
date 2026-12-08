---
name: build-screen
description: Build a prototype screen from existing design-system components and tokens. Use when asked to add or implement a screen in a prototype, or says /build-screen.
---

# Build screen

1. **Inputs.** Confirm the prototype (`projects/<name>`), the screen's purpose and its content. If a Figma link is given, use the `figma:figma-design-to-code` skill and treat its output as a reference to adapt.
2. **Reuse first.** Look in `shared/design-system/src/components/` (and its README) for each element. Use the components with their real props, and use `var(--...)` tokens for any custom CSS. Do not hardcode colors, sizes, radii or fonts.
3. **Gaps.** If something is missing or a component can't express the design, stop and ask the user. Do not invent a variant, and do not change `shared/design-system`. A prototype-specific component goes in the prototype's own folder, and only after the user agrees.
4. **Write the screen** in `projects/<name>/src/screens/<Name>.tsx`. Screens are content only, so add Topbar, Tabbar and similar bars from the design system only if the design has them. Mock data is plain JSON next to the screens. State is React state only.
5. **Wire it up** in `App.tsx`. The template has no navigation. Ask how screens connect if it isn't clear.
6. **Check.** `corepack pnpm --filter <name> build`, then look at it in the browser at 390px and at desktop width.
