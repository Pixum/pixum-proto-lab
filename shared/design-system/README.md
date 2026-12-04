# @pixum/design-system

Shared design system for new Pixum Proto Lab projects. Projects opt in explicitly. Existing projects do not use it.

## Status: tokens, fonts and icons done, components not started

Tokens, fonts and the icon default come from the Figma Foundation library. There are no components yet. Spacing and sizing tokens are intentionally not included.

| Folder | Purpose | State |
|---|---|---|
| `src/tokens/` | Design tokens | `colors.css` (`--color-*`, Light in `:root`, Dark under `:root[data-theme='dark']`), `typography.css` (`--text-<style>-*`, in rem), `effects.css` (`--elevation-1..3`, `--blur-md`) and `borders.css` (`--border-width-*`, `--border-radius-*`) |
| `src/fonts/` | Font files and `fonts.css` (`@font-face`) for Bricolage Grotesque and Inter (both variable fonts) | done |
| `src/components/` | Reusable UI components | empty |
| `src/icons/` | Icon CSS defaults (`icons.css`: Rounded, weight 400, filled). The font is generated per project, see Icons | done |
| `scripts/` | `pixum-icons`: generates the per-project icon font | done |
| `src/styles/` | Shared CSS, exported as `@pixum/design-system/styles` | `index.css` imports fonts, icon defaults and all tokens |

## Using it in a project

Add the dependency in the project's `package.json`:

```json
"dependencies": { "@pixum/design-system": "workspace:*" }
```

Then run `pnpm install` at the repo root and import:

```tsx
import '@pixum/design-system/styles'
import { Button } from '@pixum/design-system' // once components exist
```

## Icons

Google Material Symbols Rounded, weight 400, **filled by default**. The design system only provides the CSS defaults (`src/icons/icons.css`). It does not ship the font. Each project generates a font with **only the icons it uses**, which is a few KB instead of 5.4 MB.

In the project:

1. Create `icons.json` with the icon names (underscores, as on [fonts.google.com/icons](https://fonts.google.com/icons?icon.set=Material+Symbols&icon.style=Rounded)):

   ```json
   ["check_circle", "home", "search"]
   ```
2. Add the script `"icons": "pixum-icons"` to the project's `package.json`, and run `pnpm --filter <project> icons`. It downloads the subset once and writes `src/icons/material-symbols.woff2` and `.css`. **Commit both files.** Nothing is loaded from Google at runtime.
3. Import the generated CSS once, next to the design-system styles:

   ```tsx
   import '@pixum/design-system/styles'
   import './icons/material-symbols.css'
   ```
4. Use the icons:

   ```html
   <span class="material-symbols-rounded">home</span>
   <span class="material-symbols-rounded icon-outlined">home</span> <!-- unfilled -->
   ```

Run the script again whenever `icons.json` changes. Unknown names are rejected with an error, because Google would silently ignore them.

Not covered: the Figma icon page also has custom Pixum icons (flags, `dhl`, `pixum_sun`…) and icons whose Figma name differs from the Google name. Those are not Material Symbols and need a separate step.

## How it is built

There is no build step. `package.json` points `exports` at `src/`, and the consuming project's Vite compiles it. Consumers need `react` and `react-dom` 19 (peer dependencies).
