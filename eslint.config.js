// Limits match weed-hunter (see AGENTS.md "Size and complexity limits").
//
// RATCHET: limits are errors everywhere except the files in LEGACY, which only warn. Fix a file,
// delete it from the list, and it stays protected. Never add a file to a list.
import js from '@eslint/js';
import astro from 'eslint-plugin-astro';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const LIMITS = {
  complexity: 10,
  'max-depth': 3,
  'max-lines': { max: 300, skipBlankLines: true, skipComments: true },
  'max-lines-per-function': { max: 50, skipBlankLines: true, skipComments: true },
  'max-nested-callbacks': 3,
  'max-params': 4,
};
const OTHER = ['@typescript-eslint/no-explicit-any', 'astro/no-unused-css-selector'];

const severity = (level) => ({
  ...Object.fromEntries(Object.entries(LIMITS).map(([rule, option]) => [rule, [level, option]])),
  ...Object.fromEntries(OTHER.map((rule) => [rule, level])),
});

/** Files that still break a limit. Shrink this list; do not grow it. */
const LEGACY = [
  'src/components/LicenseSearch.tsx',
  'src/components/StatsDashboard.tsx',
  'src/pages/county/\\[county\\].astro',
  'src/pages/index.astro',
  'src/pages/license/\\[license_number\\].astro',
];

export default tseslint.config(
  { ignores: ['dist/**', '.astro/**', 'coverage/**', 'data/**', 'public/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...astro.configs.recommended,
  {
    files: ['**/*.{ts,tsx,astro,js,mjs}'],
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
    rules: {
      ...severity('error'),
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
    },
  },
  { files: ['**/*.test.ts', 'checks/**'], rules: { 'max-lines-per-function': 'off' } },
  { files: ['src/env.d.ts'], rules: { '@typescript-eslint/triple-slash-reference': 'off' } },
  // .astro inline scripts are linted as virtual files (<file>/*.ts), so match both forms
  ...(LEGACY.length
    ? [{ files: LEGACY.flatMap((f) => [f, `${f}/**`]), rules: severity('warn') }]
    : []),
);
