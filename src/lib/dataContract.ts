/** Publisher-side checks of data/ against docs/data-contract.md. */
import { z } from 'zod';

const isoDate = z.string().regex(/^(\d{4}-\d{2}-\d{2})?$/, 'expected YYYY-MM-DD or empty');
const required = z.string().min(1);

const licenseSchema = z.object({
  LICENSE_NUMBER: required,
  BUSINESS_NAME: required,
  LICENSE_TYPE: required,
  LICENSE_STATUS: required,
  ESTABLISHMENT_ZIP: z.string().regex(/^\d{5}$/),
  ESTABLISHMENT_CITY: required,
  ESTABLISHMENT_COUNTY: required,
  ESTABLISHMENT_ADDRESS_1: z.string(),
  BUSINESS_PHONE: z.string(),
  COMMENCE_OPERATIONS_DATE: isoDate,
  LIC_EXPIRATION_DATE: isoDate,
  DBE: z.string(),
  PRIORITY_REVIEW_TYPE: z.string(),
});

type Row = Record<string, unknown>;

const RESTRICTED_TYPE = /deliver|courier|microbusiness/i;
const WITHHELD = ['ESTABLISHMENT_ADDRESS_1', 'ESTABLISHMENT_ADDRESS_2', 'BUSINESS_PHONE'];

function recordProblems(row: Row): string[] {
  const id = String(row.LICENSE_NUMBER);
  const parsed = licenseSchema.safeParse(row);
  const problems = parsed.success
    ? []
    : parsed.error.issues.map((issue) => `${id}: ${issue.path.join('.')} ${issue.message}`);
  if ('EIN_TIN' in row) problems.push(`${id}: EIN_TIN must never be published`);
  if (RESTRICTED_TYPE.test(String(row.LICENSE_TYPE)) && WITHHELD.some((field) => row[field])) {
    problems.push(`${id}: restricted license type publishes a street address or phone`);
  }
  return problems;
}

export function licenseProblems(rows: Row[]): string[] {
  if (rows.length === 0) return ['licenses: empty dataset'];
  const problems = rows.flatMap(recordProblems);
  const unique = new Set(rows.map((row) => row.LICENSE_NUMBER));
  if (unique.size !== rows.length) problems.push('licenses: LICENSE_NUMBER is not unique');
  return problems;
}

const lines = (text: string): string[] =>
  text
    .split('\n')
    .filter((line) => line.trim())
    .map((line) => JSON.stringify(JSON.parse(line)));

/** Every per-license line must appear in the global log, and the reverse. */
export function changelogProblems(global: string, perLicense: string[]): string[] {
  const expected = lines(global).sort();
  const actual = perLicense.flatMap(lines).sort();
  const known = new Set(expected);
  const strays = actual.filter((line) => !known.has(line));
  const problems = strays.map((line) => `changelog: not in changes.jsonl: ${line}`);
  if (actual.length !== expected.length) {
    problems.push(`changelog: ${expected.length} global lines, ${actual.length} per-license lines`);
  }
  return problems;
}

/** The site's totals rely on delivery sales being contained in the adult-use dataset. */
export function deliveryProblems(adultUse: Row[], delivery: Row[]): string[] {
  const key = (row: Row) =>
    JSON.stringify([
      row.SaleDate,
      row.DataType,
      row.ProductCategoryName,
      row.Quantity,
      row.TOTAL_$,
    ]);
  const contained = new Set(adultUse.map(key));
  const missing = delivery.filter((row) => !contained.has(key(row))).length;
  return missing ? [`sales: ${missing} delivery rows are not in the adult-use dataset`] : [];
}
