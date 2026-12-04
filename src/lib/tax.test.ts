import { describe, expect, it } from 'vitest';
import { estimateTaxes } from './tax';

describe('estimateTaxes', () => {
  it('applies the three rates', () => {
    expect(estimateTaxes(1000).map((t) => t.value)).toEqual([107.5, 62.5, 30]);
  });
});
