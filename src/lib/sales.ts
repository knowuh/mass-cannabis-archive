/** Aggregations over the CCC gross sales datasets. */
export interface SaleRow {
  SaleDate: string;
  DataType: string;
  TOTAL_$?: string;
}

export interface SegmentTotal {
  date: string;
  segment: string;
  total: number;
}

export const amount = (row: SaleRow): number => parseFloat(row.TOTAL_$ ?? '') || 0;

export const sumSales = (rows: SaleRow[]): number =>
  rows.reduce((sum, row) => sum + amount(row), 0);

function monthlyTotals(rows: SaleRow[]): Map<string, number> {
  const totals = new Map<string, number>();
  for (const row of rows) {
    const month = row.SaleDate.slice(0, 7);
    totals.set(month, (totals.get(month) ?? 0) + amount(row));
  }
  return totals;
}

/**
 * Monthly revenue by market segment. The CCC adult-use dataset already contains every delivery
 * sale (the delivery dataset is a subset of it), so adult-use is split rather than added to.
 */
export function segmentSplit(adultUse: SaleRow[], medical: SaleRow[]): SegmentTotal[] {
  const segments: [string, SaleRow[]][] = [
    ['Adult-Use Retail', adultUse.filter((row) => row.DataType === 'Retail')],
    ['Adult-Use Delivery', adultUse.filter((row) => row.DataType !== 'Retail')],
    ['Medical', medical],
  ];
  return segments
    .flatMap(([segment, rows]) =>
      [...monthlyTotals(rows)].map(([date, total]) => ({ date, segment, total })),
    )
    .sort((a, b) => a.date.localeCompare(b.date));
}

/** Running total of all segments, by month. */
export function cumulativeSales(split: SegmentTotal[]): { date: string; total: number }[] {
  const months = new Map<string, number>();
  for (const { date, total } of split) months.set(date, (months.get(date) ?? 0) + total);
  let running = 0;
  return [...months]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, total]) => ({ date, total: (running += total) }));
}
