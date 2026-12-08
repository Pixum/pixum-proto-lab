# Pixum Proto Lab

A repo of independent UX prototypes. Each one is deployed to GitHub Pages under its own URL. New projects can opt into a shared design system.

```text
pixum-proto-lab/
├── projects/
│   ├── smart-select-prototype/   legacy, npm
│   ├── layouts-experimental/     legacy, npm
│   ├── design-system-showcase/   every design-system component and state, published like a project
│   └── new-project-template/     template, pnpm, uses the shared design system
├── shared/
│   └── design-system/            @pixum/design-system (foundation only, see its README)
├── site-index/                   index page linking to all projects
├── .github/workflows/deploy.yml  build and deploy
├── package.json                  workspace root (pnpm version pinned)
└── pnpm-workspace.yaml
```

## Two kinds of project

| | Legacy project | Workspace project |
|---|---|---|
| Examples | `smart-select-prototype`, `layouts-experimental` | `new-project-template` and every new project |
| Package manager | npm, own `package-lock.json` | pnpm, one `pnpm-lock.yaml` at the root |
| Part of the pnpm workspace | No | Yes |
| Shared design system | Never used | Opt-in |

**How the legacy projects stay independent.** `pnpm-workspace.yaml` excludes them by name. `pnpm install` never touches them, they keep their own dependencies and versions, and they have no access to `shared/`. They need no code changes. Their build output is byte-identical to before the refactor.

## Shared design system

`shared/design-system` is the package `@pixum/design-system`. Only workspace projects can use it, and only if they declare it as a dependency. Nothing is inherited automatically: no tokens, no global CSS. It currently has no tokens or components. See [its README](shared/design-system/README.md).

## Create a new project

1. Copy `projects/new-project-template` to `projects/<name>`.
2. In the copy:
   - Set `"name"` in `package.json` to `<name>`.
   - Set `base` in `vite.config.ts` to `/pixum-proto-lab/<name>/`. This must match the folder name.
   - Edit the `<title>` in `index.html`.
3. Run `pnpm install` at the repo root.
4. Develop with `pnpm --filter <name> dev`.
5. Add a link to `site-index/index.html`. This step is manual.

The template shows each screen full-bleed on phones and in a centered phone frame (with a simulated status bar) on desktop. Screens go in `src/screens/` and have no bars or navigation by default. Nothing persists, so reloading the page resets the prototype. See [docs/prototype-template.md](docs/prototype-template.md).

Do not create a `package-lock.json` in a new project. Its absence is what tells the deploy workflow to build it with pnpm.

### Opt into the shared design system

The template already does. For a project without it, add `"@pixum/design-system": "workspace:*"` to `dependencies`, run `pnpm install`, and import:

```tsx
import '@pixum/design-system/styles'
```

For icons, each project lists the Material Symbols it uses in `icons.json` and generates its own small font with `pnpm --filter <name> icons`. See the [design-system README](shared/design-system/README.md#icons).

To skip the design system, remove that dependency and the imports.

## Deployment

`.github/workflows/deploy.yml` runs on every push to `main`:

1. It installs the pnpm workspace once (`pnpm install --frozen-lockfile`).
2. It loops over every folder in `projects/`.
   - With a `package-lock.json` (legacy): `npm ci && npm run build` in that folder.
   - Without one (workspace project): `pnpm --filter ./projects/<name> build`.
3. It copies each project's `dist/` to `site/<name>/` and publishes `site/` to GitHub Pages.

Each project is served at `https://<host>/pixum-proto-lab/<name>/`. Existing URLs are unchanged. `new-project-template` is built as a smoke test of the shared library but **not published**.
