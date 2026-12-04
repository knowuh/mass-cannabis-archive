/** Rough statewide cannabis tax estimate. Rates: https://masscannabiscontrol.com/taxes-and-fees */
export const TAX_RATES = {
  stateExcise: 0.1075,
  stateSales: 0.0625,
  localMaximum: 0.03,
} as const;

/**
 * @param adultUseSales Gross adult-use sales, delivery included. Medical sales are exempt from all
 * three taxes and must not be passed in.
 */
export function estimateTaxes(adultUseSales: number): { label: string; value: number }[] {
  return [
    { label: 'State excise (10.75%)', value: adultUseSales * TAX_RATES.stateExcise },
    { label: 'State sales (6.25%)', value: adultUseSales * TAX_RATES.stateSales },
    { label: 'Local (up to 3%)', value: adultUseSales * TAX_RATES.localMaximum },
  ];
}
