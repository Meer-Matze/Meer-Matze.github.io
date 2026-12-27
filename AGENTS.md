# Repository Guidelines

## Project Structure & Module Organization

Firefly is an Astro 7 site with Svelte islands and TypeScript configuration. Main source code lives in `src/`: routes in `src/pages`, layouts in `src/layouts`, reusable UI in `src/components`, styles in `src/styles`, content in `src/content`, helpers in `src/utils`, and Markdown/HTML plugins in `src/plugins`. Site configuration is split across `src/config` with matching type definitions in `src/types`; prefer imports from `@/config` when available. Static files served directly belong in `public`, source-managed images in `src/assets`, docs in `docs` and `Firefly-Docs`, and automation in `scripts`.

## Build, Test, and Development Commands

Use `pnpm`; the `preinstall` script enforces it.

- `pnpm dev` or `pnpm start`: run the local Astro dev server.
- `pnpm check`: run Astro diagnostics.
- `pnpm type-check`: run TypeScript with `--noEmit --isolatedDeclarations`.
- `pnpm test`: run unit tests (Vitest, 53 tests).
- `pnpm test:render`: run all 57 tests including render-layer specs (needs the Astro container; this is what CI runs).
- `pnpm format`: format `src` and `scripts` with Biome.
- `pnpm lint`: run Biome checks and safe fixes on `src` and `scripts`.
- `pnpm build`: generate GitHub-card data, LQIPs, and VNDB covers, then the Astro build, pio-asset pruning, font subsets, inline-script minification, and Pagefind search output in `dist`.
- `pnpm preview`: preview the production build locally.
- `pnpm new-post`: scaffold a new content post.

## Coding Style & Naming Conventions

Biome is the formatter and linter. It uses tabs for indentation and double quotes for JavaScript/TypeScript strings. Keep Astro and Svelte components in `PascalCase` (`PostCard.astro`, `Search.svelte`), config modules in `camelCase` ending with `Config.ts`, and utilities in descriptive kebab case such as `date-utils.ts`. Keep `src/types` aligned with `src/config`. Avoid unrelated formatting churn.

## Testing Guidelines

Unit tests run on Vitest: `pnpm test` covers 53 logic tests; `pnpm test:render` covers all 57 including render-layer specs that compile `.astro` files through the Astro container (`vitest.astro.config.ts`). CI (`.github/workflows/build.yml`, "Build and Check") runs `astro check`, `pnpm type-check`, `pnpm astro build`, and `pnpm test:render`; a separate workflow runs `biome ci ./src`. Before submitting changes, run `pnpm check`, `pnpm type-check`, `pnpm test:render`, and `pnpm build` for rendering, content, or generated asset work. For visual or interactive changes, verify with `pnpm dev` or `pnpm preview` and include screenshots in the PR. Name future tests near the feature they cover, using the local file name as the stem.

## Diagram Component

Before changing `src/components/custom/diagram/` (refactors, new syntax, new primitives), read `DESIGN.md` in that directory: it records why things are the way they are and which decisions are intentionally not to revisit. To overturn a decision there, state why its "reconsider when" condition has been met and get approval first.

## Commit & Pull Request Guidelines

Use Conventional Commits, matching the current history: `feat: ...`, `fix: ...`, and `chore: ...`. Keep commits and PRs focused on one concern. PRs should include a concise summary, linked issues when relevant, validation commands run, and screenshots for UI changes. Discuss major features or design changes in an issue or discussion before implementation.

## Security & Configuration Tips

Do not commit secrets, tokens, or service keys in config files. Keep deployment-specific settings in the target platform environment, and review generated files such as `dist`, `src/constants/lqips.json`, and `src/constants/icons.ts` before committing them.
