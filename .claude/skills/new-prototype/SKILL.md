---
name: new-prototype
description: Start a new independent prototype from projects/new-project-template, then follow the user's lead step by step. Use when the user wants to start a new prototype or says /new-prototype.
---

# New prototype

The user designs the journey and guides you one step at a time. Do not propose a user flow, a screen list or screen content, and do not build anything the user hasn't asked for.

1. **Name.** Ask only for the project name (kebab-case). Ask nothing else up front.
2. **Scaffold the empty project.** Follow the README's "Create a new project" steps:
   - Copy `projects/new-project-template` to `projects/<name>`, leaving out `dist/`, `node_modules/` and `tsconfig.tsbuildinfo`.
   - Set `name` in `package.json`, `base` in `vite.config.ts` (`/pixum-proto-lab/<name>/`) and the `<title>` in `index.html`.
   - Run `corepack pnpm install` at the repo root.
   - Do not create a `package-lock.json`.
   - Leave `ExampleScreen` as the placeholder. Do not add the link to `site-index/index.html` unless asked.
3. **Start the dev server** (`corepack pnpm --filter <name> dev`) and give the user the URL.
4. **Wait for the user's next instruction.** Then do exactly that step: a screen (with `/build-screen`), a change, a transition, and so on. After each step, show the result, say what you did and wait for the next instruction.
5. **Ask when unclear.** If an instruction is ambiguous or the design system lacks something, ask. Do not guess or work around it, and do not change `shared/`.
6. **Icons.** When a screen needs icons, add them to `icons.json` and run `corepack pnpm --filter <name> icons`.

Never import from another project. Offer `/review-ui` and `/test-prototype` only when the user says the prototype is done.
