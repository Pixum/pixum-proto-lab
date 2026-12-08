# Design system

Package: `shared/design-system` (`@pixum/design-system`). Usage and per-component details are in its [README](../shared/design-system/README.md). Every component and state is in `projects/design-system-showcase`.

## Confirmed decisions
- **Sources:** tokens, fonts and the icon default come from the Figma Foundation library. Components come from the "APP - Component Lib" file.
- **Colors:** `--color-*`. Light in `:root`, Dark under `:root[data-theme='dark']`.
- **Typography:** `--text-<style>-*`, in rem. Fonts: Bricolage Grotesque and Inter, both variable fonts.
- **Effects:** `--elevation-1..3`, `--blur-md`.
- **Borders:** `--border-width-*`, `--border-radius-*`.
- **Spacing and sizing tokens:** intentionally not included.
- **Icons:** Material Symbols, Rounded, weight 400, filled by default. Each project lists its icons in `icons.json` and generates its own font (`pnpm --filter <name> icons`).
- **Components:** only the variants and states that exist in Figma are implemented. Pressed, focused and disabled use native `:active`, `:focus-visible` and `disabled`. Figma has no hover state, so there is none.
- **No body reset in the design system.** The prototype template sets `body { margin: 0 }` and the body font.

## Rules
- Do not add tokens, variants or states that aren't in Figma without approval.
- Prototype-specific needs are never solved by changing a shared component. Ask first.
- New component: add it to `src/components/`, add a showcase section (with `id`) and an overview entry with the same `id`, then update the README table.
