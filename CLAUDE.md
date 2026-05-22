# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
pnpm dev        # start dev server at localhost:3000
pnpm build      # production build
pnpm start      # run production server
pnpm lint       # run ESLint
```

Package manager is **pnpm**. Do not use npm or yarn.

## Stack

- **Next.js 16.2.6** — App Router only (`app/` directory). Pages Router is not used.
- **React 19.2.4**
- **Tailwind CSS v4** — configured via PostCSS (`@tailwindcss/postcss`). No `tailwind.config.js`.
- **TypeScript** — strict mode, path alias `@/*` maps to the project root.
- **Geist** fonts loaded via `next/font/google`, exposed as CSS variables `--font-geist-sans` / `--font-geist-mono`.

## Next.js 16 Breaking Changes

These differ from what most training data covers — read the relevant guide at `node_modules/next/dist/docs/` before writing code.

**Async-only APIs** — synchronous access is fully removed. Always `await`:
- `cookies()`, `headers()`, `draftMode()`
- `params` and `searchParams` in `layout.tsx`, `page.tsx`, `route.ts`, and metadata image files

**Routing rename** — `middleware.ts` is now `proxy.ts`; the export is `proxy`, not `middleware`. The `edge` runtime is not supported in proxy files.

**Slow navigations** — Suspense alone is not enough. Export `unstable_instant` from the route as well (see `node_modules/next/dist/docs/01-app/02-guides/instant-navigation.mdx`).

**`revalidateTag`** — now requires a second `cacheLife` argument; single-argument form is a TypeScript error.

## Tailwind v4 Syntax

Globals use `@import "tailwindcss"` (not `@tailwind` directives). Custom design tokens go in `@theme inline {}` blocks inside the CSS file, not in a JS config.
