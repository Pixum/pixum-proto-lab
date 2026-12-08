# Prototype template

**Status: approved and implemented** in `projects/new-project-template`.

## Visual structure
- Viewport: mobile. On a phone (below 600px) the prototype fills the screen. At 600px and wider it shows in a centered 390 x 844 frame with a 48px corner radius (`--border-radius-3xl`) on a `--color-surface-container` background. The frame is `src/PhoneFrame.tsx`.
- The desktop frame has a simulated iPhone status bar: Dynamic Island, a fixed "9:41", and the signal, Wi-Fi and battery icons from Figma (`src/assets/status-icons.svg`). It is 54px tall, sticky, and hidden on phones, which show their own. Known gaps: the icons are black and disappear in dark mode, and the island (126 x 37) and the time font (Inter 600) differ slightly from Figma (125 x 37, SF Pro Semibold).
- Screens are content only. There is no default Topbar, Navbar, Tabbar or Bottombar. A prototype adds the design-system bars it needs.
- No on-screen prototype controls (no reset button, no screen jumper).

## Interaction behavior
- No built-in navigation and no default screen transition. Each prototype adds both when the test needs them.
- Mock data is plain JSON.
- State is React state only.
- Not defined yet: forms and input behavior, modals and overlays. Prototypes use the design-system components (`TextField`, `BottomSheet`, `Alert`, ...) as needed.

## Reset
- Nothing persists, so a page reload is the reset. There is no reset button, URL flag or persisted-state hook.

## Organization
- Flat `src/` with a `screens/` folder. Mock data and assets are placed by each prototype.
- `src/screens/ExampleScreen.tsx` is a placeholder to replace.
