# AGENTS.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

`@gleich/ui` is a Svelte 5 component library shared across Matt Gleich's personal projects. The repo holds two things:

- `src/lib`: the published npm package. `svelte-package` compiles it to `dist`.
- `src/routes`: the demo site at [ui.mattglei.ch](https://ui.mattglei.ch), a SvelteKit app rendered by a Cloudflare Worker. None of it ships in the package. The page is not prerendered: `prerender = true` is set in `+server.ts`, which does not apply to pages.

## Commands

Use pnpm.

```bash
pnpm dev          # run the demo site and open it in the browser
pnpm check        # type check with svelte-check
pnpm lint         # prettier --check and eslint
pnpm format       # prettier --write
pnpm build        # build the demo site, then package src/lib into dist and run publint
pnpm run deploy   # deploy the demo site with wrangler, uploads the existing build so run pnpm build first
```

`run` is required for `deploy` because plain `pnpm deploy` is a pnpm builtin that shadows the script.

There are no tests. CI only runs `lint` and `build`, so run `check` locally to catch type errors.

## Adding or changing a component

A new component touches four places:

1. `src/lib/<kebab-case-name>.svelte`
2. `src/lib/index.ts`, which exports it along with any public types (types live in the component's `<script module>` block)
3. `src/routes/+page.svelte`, which needs both an entry in the `sections` array (drives the `TickRail`) and a matching `<Section id="...">` demo ending in `<Code name="..." />`
4. `src/snippets/<kebab-case-name>.svelte`, the code shown by `<Code>`. Keep it in step with the demo. The `snippets` plugin in `vite.config.ts` highlights it at build time, so shiki stays a dev dependency.

New color variables are also shown on the demo page through the `colors` array, which is laid out in rows of three.

## Styling

`src/lib/styles.css` is exported as `@gleich/ui/styles.css` and is required by the components, since their scoped styles reference its CSS variables. It also styles bare elements globally, which is why there are `a` and `button` demos but no Link or Button components. Changes to it affect every consuming project.

- Dark is the default theme. Light mode is a `prefers-color-scheme: light` override of the same variables, so check both when changing a color.
- `static/styles.css` is a symlink to `src/lib/styles.css` so the demo site serves it at `/styles.css`. Do not replace it with a copy.
- The package ships no fonts. The `@font-face` rules and font families in `src/routes/global.css` and the preloads in `src/app.html` belong to the demo site only.

## Coupled values

These have to be changed together:

- The `theme-color` metas in `dynamic-head.svelte` hardcode the dark and light values of `--actual-background-color` from `styles.css`.
- `tick-rail.svelte` sits outside the content column, so its media queries and label width are derived from the 1040px max width in `layout.svelte`.

## Consumer constraints

- `DynamicHead` imports `$app/state`, so the package only works inside SvelteKit apps.
- `DynamicHead` loads icons and the default opengraph image from `https://mattglei.ch` unless `iconRoot` and `opengraphImage` are passed.
