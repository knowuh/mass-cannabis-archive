const latest = (values: string[]): string | null =>
  values.reduce<string | null>((max, value) => (max === null || value > max ? value : max), null);

/** How current the data is, read from the data itself (no fetch timestamp is published). */
export function dataFreshness(sales: { SaleDate: string }[], changelog: string) {
  const changes = changelog
    .split('\n')
    .filter((line) => line.trim())
    .map((line) => (JSON.parse(line) as { ts: string }).ts.slice(0, 10));
  return {
    salesThrough: latest(sales.map((row) => row.SaleDate)) ?? 'unknown',
    lastLicenseChange: latest(changes) ?? 'unknown',
  };
}
