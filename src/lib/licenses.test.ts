import { describe, expect, it } from 'vitest';
import { licensesStartedByMonth } from './licenses';

describe('licensesStartedByMonth', () => {
  it('groups by month and skips licenses that have not started', () => {
    const dates = ['2020-02-10', '2019-05-20', '2019-05-01', ''];
    const licenses = dates.map((COMMENCE_OPERATIONS_DATE) => ({ COMMENCE_OPERATIONS_DATE }));
    expect(licensesStartedByMonth(licenses)).toEqual([
      { date: '2019-05', count: 2 },
      { date: '2020-02', count: 1 },
    ]);
  });

  it('rejects the old date format instead of charting nonsense', () => {
    expect(() => licensesStartedByMonth([{ COMMENCE_OPERATIONS_DATE: '05-20-2019' }])).toThrow();
  });
});
