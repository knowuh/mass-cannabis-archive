import { describe, expect, it } from 'vitest';
import { changelogProblems, deliveryProblems, licenseProblems } from './dataContract';

const license = {
  LICENSE_NUMBER: 'MR1',
  BUSINESS_NAME: 'Shop',
  LICENSE_TYPE: 'Marijuana Retailer',
  LICENSE_STATUS: 'Active',
  ESTABLISHMENT_ZIP: '01001',
  ESTABLISHMENT_CITY: 'AGAWAM',
  ESTABLISHMENT_COUNTY: 'Hampden',
  ESTABLISHMENT_ADDRESS_1: '1 Main St',
  BUSINESS_PHONE: '555-0100',
  COMMENCE_OPERATIONS_DATE: '',
  LIC_EXPIRATION_DATE: '2027-01-01',
  DBE: 'Not a DBE',
  PRIORITY_REVIEW_TYPE: 'General Applicant',
};

describe('licenseProblems', () => {
  it('accepts a conforming record', () => {
    expect(licenseProblems([license])).toEqual([]);
  });

  it.each([
    ['an old date format', { LIC_EXPIRATION_DATE: '01-01-2027' }],
    ['a tax ID', { EIN_TIN: 'x' }],
    ['an address on a courier', { LICENSE_TYPE: 'Marijuana Courier' }],
  ])('rejects %s', (_name, change) => {
    expect(licenseProblems([{ ...license, ...change }])).toHaveLength(1);
  });

  it('rejects an empty dataset and duplicate numbers', () => {
    expect(licenseProblems([])).toHaveLength(1);
    expect(licenseProblems([license, license])).toHaveLength(1);
  });
});

describe('changelogProblems', () => {
  it('flags a line missing from the global log', () => {
    expect(changelogProblems('{"a":1}\n', ['{"a": 1}\n'])).toEqual([]);
    expect(changelogProblems('{"a":1}\n', ['{"a":1}\n{"a":2}\n'])).toHaveLength(2);
  });
});

describe('deliveryProblems', () => {
  it('flags delivery sales that adult-use does not contain', () => {
    expect(deliveryProblems([], [{ SaleDate: '2026-01-01' }])).toHaveLength(1);
  });
});
