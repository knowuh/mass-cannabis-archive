import { describe, expect, it } from 'vitest';
import { cumulativeSales, segmentSplit, sumSales } from './sales';

const row = (SaleDate: string, DataType: string, total: string) => ({
  SaleDate,
  DataType,
  TOTAL_$: total,
});
const adultUse = [
  row('2026-01-05', 'Retail', '100'),
  row('2026-01-06', 'Delivery Couriers', '10'),
  row('2026-02-01', 'Delivery Operators', '5'),
];
const medical = [row('2026-01-07', 'Retail', '20'), row('2026-01-08', 'Delivery Couriers', '2')];

describe('segmentSplit', () => {
  it('counts each adult-use delivery sale once', () => {
    const split = segmentSplit(adultUse, medical);
    const total = split.reduce((sum, s) => sum + s.total, 0);
    expect(total).toBe(sumSales(adultUse) + sumSales(medical));
  });

  it('separates retail, delivery and medical by month', () => {
    expect(segmentSplit(adultUse, medical)).toContainEqual({
      date: '2026-01',
      segment: 'Adult-Use Delivery',
      total: 10,
    });
  });
});

describe('cumulativeSales', () => {
  it('runs a total across months', () => {
    expect(cumulativeSales(segmentSplit(adultUse, medical))).toEqual([
      { date: '2026-01', total: 132 },
      { date: '2026-02', total: 137 },
    ]);
  });
});

describe('sumSales', () => {
  it('treats a missing amount as zero', () => {
    expect(sumSales([{ SaleDate: '2026-01-01', DataType: 'Retail' }])).toBe(0);
  });
});
