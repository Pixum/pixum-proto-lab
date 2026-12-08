---
name: test-prototype
description: Test a prototype's interactions and user flows in a real browser with the Playwright MCP tools. Use when asked to test or verify a prototype, or says /test-prototype.
---

# Test prototype

Uses the Playwright MCP browser tools (load them with ToolSearch if needed). No test dependency is installed in the repo.

1. **Start.** `corepack pnpm --filter <name> dev`, then open the printed URL (it includes the `/pixum-proto-lab/<name>/` base path).
2. **Flow.** Get the intended user flow (ask if unclear). Walk through it end to end by clicking and typing, and confirm each screen and state appears as expected.
3. **Interactions.** Try every interactive element on each screen: buttons, inputs, sheets, alerts, toasts. Check pressed, focus and disabled states.
4. **Viewports.** Repeat at 390px wide (full-bleed) and 1200px (centered frame).
5. **Console.** Check `browser_console_messages` at error level. A missing favicon is not a prototype error.
6. **Reset.** Reload mid-flow and confirm it returns to the first screen with initial state.
7. **Build.** `corepack pnpm --filter <name> build` passes.
8. **Report.** List what passed, what failed with the steps to reproduce, and what you did not test. Stop the dev server when done.
