# Pixum Proto Lab

A repo of independent UX prototypes for research and user testing. Each prototype is deployed to GitHub Pages under its own URL. New prototypes start from a template and use a shared design system based on the Figma library.

## Architecture
- `projects/<name>/`: one independent app each (React, TypeScript, Vite). Own dev server, `vite.config.ts` and build.
- `projects/new-project-template/`: the starter for every new prototype. See `docs/prototype-template.md`.
- `shared/design-system/`: `@pixum/design-system` (tokens, fonts, icons, components). Projects opt in with `"@pixum/design-system": "workspace:*"`.
- `projects/design-system-showcase/`: every component and state. Add a section and an overview entry when you add a component.
- `docs/`: `design-system.md`, `prototype-template.md`.
- pnpm workspace (version pinned in root `package.json`). Run it with `corepack pnpm ...` if `pnpm` is not on PATH.
- Stack: React, TypeScript, Vite, CSS custom properties for tokens, Motion for animation, Material Symbols for icons. No backend or database unless asked.

## Legacy projects
`smart-select-prototype` and `layouts-experimental` use npm, are not in the workspace and never use the design system. Do not touch them unless explicitly asked.

## Rules
- Reuse existing design tokens and components. Check `shared/design-system/src/components/` first.
- Never invent design-system values (colors, sizes, radii, variants). If a value is missing, ask.
- Never modify a shared component to solve a problem that is specific to one prototype. If a shared component can't do what a prototype needs, stop and ask before any workaround.
- Prototypes stay independent: no imports between projects, and shared code only through `@pixum/design-system`.
- Keep prototype-specific components in the prototype's own folder.
- Ask when requirements are ambiguous. Do not make design decisions on the user's behalf.
- Record important architectural decisions in `docs/`.

## Creating a prototype
1. The user names the project. Claude scaffolds an empty project from `projects/new-project-template` (steps in the README).
2. The user designs the journey and guides Claude step by step. Claude does not propose flows or screens, and does only the step it is given.
3. After each step Claude shows the result and waits. Review in the browser and refine on request.

Skills in `.claude/skills/`: `/new-prototype`, `/build-screen`, `/add-component`, `/review-ui`, `/test-prototype`.

## Conventions
- A prototype's `src/` is flat with `screens/`. Screens are content only: add design-system bars (Topbar, Tabbar, ...) when needed. No built-in navigation or transitions. Mock data is plain JSON. State is React state only, so reloading resets.
- Components are one folder each with a CSS Module, as in `shared/design-system/src/components/`.
- Do not create a `package-lock.json` in a workspace project.

## Quality checks
Before calling a prototype done: matches Figma, uses tokens (no hardcoded values), component variants and states correct, layout and spacing, phone width (390px) and desktop frame, every interaction and the whole flow works, no console errors, reload resets. Use the Playwright MCP tools for browser checks (`/test-prototype`).
