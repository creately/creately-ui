# @creately/ui

Creately's shared design tokens and React UI primitives. Extracted from `creately-ai/src/components/ui`
so every Creately frontend renders with the same look: navy + coral brand, DM Sans, 4px radius, light/dark.

Built on shadcn/ui (new-york) + Radix, Tailwind CSS v4, lucide icons, sonner toasts.

## Use it

```bash
bun add @creately/ui
```

```css
/* your app's entry stylesheet */
@import "tailwindcss";
@import "@creately/ui/styles.css";
```

```html
<!-- index.html: fonts are loaded by the app -->
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />
```

```tsx
import { Button, ThemeProvider, Toaster } from "@creately/ui"
```

`styles.css` declares `@source` for the package's compiled components, so Tailwind picks up their classes
without extra config. Dark mode is class-based (`.dark` on `<html>`), managed by `ThemeProvider`
(localStorage key `creately-theme-mode`, shared with creately-ai and synced across tabs).

## What belongs here

Generic, app-agnostic primitives and tokens only. No data fetching, i18n, routing or product logic —
components take strings/labels as props. Product-specific components stay in their app.

## Develop

```bash
bun install
bun run dev        # playground at playground/
bun run lint && bun run typecheck && bun run build
```

Local consumption before publishing: in the consuming app, `"@creately/ui": "file:../creately-ui"`
(run `bun run build` here first).

## Brand assets

`@creately/ui/assets/creately-logo.svg` (wordmark, light backgrounds) and
`@creately/ui/assets/creately-logo-mark.svg` (mark only). Import them through your bundler.

## Theme

creately-ai's dashboard is light-only. Light-only apps can skip `ThemeProvider`; components that
care (`Toaster`) default to light.

## Release

Bump `version` in package.json, commit, then tag `vX.Y.Z` and push the tag. CI lints, typechecks,
builds and publishes to npm (needs the `NPM_TOKEN` repo secret). Consumers then depend on
`"@creately/ui": "^X.Y.Z"` instead of the local `file:` path.
