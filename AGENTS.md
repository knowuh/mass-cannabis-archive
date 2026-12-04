# mass-cannabis-archive: agent notes

Static site (Astro + Preact) over data that weed-hunter publishes. No pipeline code lives here.
Contract: `docs/data-contract.md`. Plan: `PLAN.md`.

- Do not edit `data/ccc/current/` or `data/changelog/`; weed-hunter writes them.
- Never publish `EIN_TIN`.

## Commands

- `npm run verify` — everything CI runs before a deploy.
- `npm run verify:fast` — format, lint, CSS lint, dead code, tests (the pre-commit hook; `npm run hooks:install`).
- `npm run check:data` — validate `data/` against the contract.
- `npm run typecheck` — not yet blocking: existing errors remain.

## Size and complexity limits

complexity 10, function 50 lines, file 300 lines, 4 parameters, nesting depth 3, nested callbacks 3.
Long argument lists should provide defaults where possible. No `any`. No unused scoped selectors.

## CSS

Use the tokens in `src/styles/variables.css` for colors, fonts, sizes and spacing. Put calculations and
logic in `src/lib/` with tests, not in `.astro` frontmatter.

## Ratchet

`LEGACY` lists in `eslint.config.js` and `stylelint.config.mjs` only warn. Shrink them; never add to them.
