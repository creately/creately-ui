# @creately/ui

Shared design tokens + React primitives for Creately frontends (source of truth was creately-ai/src/components/ui).

- Stack: React 19, TS strict, Tailwind v4 (CSS-first `@theme`, no tailwind.config), shadcn new-york, Radix, lucide, sonner. Bun + Vite library mode.
- Tokens live in `src/styles/styles.css`. Keep them in sync with creately-ai until creately-ai consumes this package.
- Only generic primitives: no fetching, i18n, routing, stores or product logic. Text comes in via props.
- Every export goes through `src/index.ts`. Relative imports only (no `@/` alias) so the build output resolves.
- Use logical properties (`ps-`, `pe-`, `ms-`, `text-start`) where direction matters — consumers ship RTL locales.
- Before finishing: `bun run lint && bun run typecheck && bun run build`.
