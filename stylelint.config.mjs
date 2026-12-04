// CSS must use the design tokens in src/styles/variables.css.
// RATCHET: files in LEGACY only warn. Shrink the list; do not grow it.
const TOKEN_PROPERTIES = [
  '/color$/',
  'fill',
  'stroke',
  'font-family',
  'font-size',
  '/^margin/',
  '/^padding/',
  'gap',
];
const KEYWORDS = ['transparent', 'inherit', 'currentColor', '0', 'auto', 'none'];

/** @param {'error' | 'warning'} level */
const rules = (level) => ({
  'scale-unlimited/declaration-strict-value': [
    TOKEN_PROPERTIES,
    { ignoreValues: KEYWORDS, severity: level },
  ],
  'csstools/value-no-unknown-custom-properties': [
    true,
    { importFrom: ['src/styles/variables.css'], severity: level },
  ],
  'declaration-no-important': [true, { severity: level }],
  'max-nesting-depth': [3, { severity: level }],
});

const LEGACY = [
  'src/components/Layout.astro',
  'src/pages/index.astro',
  'src/pages/city/*.astro',
  'src/pages/county/*.astro',
  'src/pages/license/*.astro',
];

export default {
  extends: ['stylelint-config-standard', 'stylelint-config-html/astro'],
  plugins: ['stylelint-declaration-strict-value', 'stylelint-value-no-unknown-custom-properties'],
  rules: {
    ...rules('error'),
    // Range syntax (width <= 768px) needs newer browsers than this site otherwise requires.
    'media-feature-range-notation': 'prefix',
    'selector-pseudo-class-no-unknown': [true, { ignorePseudoClasses: ['global'] }],
  },
  overrides: [
    // The token file is where raw values live.
    {
      files: ['src/styles/variables.css'],
      rules: { 'scale-unlimited/declaration-strict-value': null },
    },
    ...(LEGACY.length
      ? [{ files: LEGACY, rules: rules('warning'), defaultSeverity: 'warning' }]
      : []),
  ],
};
