import { describe, expect, it } from 'vitest';
import { dataFreshness } from './freshness';

describe('dataFreshness', () => {
  it('reports the newest sale and change', () => {
    const log = '{"ts":"2026-11-22T08:00:00Z"}\n{"ts":"2026-12-04T17:00:00Z"}\n';
    const sales = [{ SaleDate: '2026-11-22' }, { SaleDate: '2026-11-01' }];
    expect(dataFreshness(sales, log)).toEqual({
      salesThrough: '2026-11-22',
      lastLicenseChange: '2026-12-04',
    });
  });

  it('says unknown when there is no data', () => {
    expect(dataFreshness([], '')).toEqual({
      salesThrough: 'unknown',
      lastLicenseChange: 'unknown',
    });
  });
});
