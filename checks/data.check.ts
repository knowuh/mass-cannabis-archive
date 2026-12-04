/** `npm run check:data`: validates the committed data. */
import { readdirSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { changelogProblems, deliveryProblems, licenseProblems } from '../src/lib/dataContract';

const read = (path: string) => readFileSync(`data/${path}`, 'utf-8');
const dataset = (name: string) => JSON.parse(read(`ccc/current/${name}.json`));

it('licenses match the contract', () => {
  expect(licenseProblems(dataset('licenses')).slice(0, 20)).toEqual([]);
});

it('the changelog copies agree', () => {
  const files = readdirSync('data/changelog/by-license');
  const perLicense = files.map((file) => read(`changelog/by-license/${file}`));
  expect(changelogProblems(read('changelog/changes.jsonl'), perLicense).slice(0, 20)).toEqual([]);
});

it('delivery sales are contained in adult-use sales', () => {
  expect(deliveryProblems(dataset('sales-adult-use'), dataset('sales-delivery'))).toEqual([]);
});

it.each([
  'sales-medical',
  'prices',
  'plant-activity',
  'agents-race',
  'agents-gender',
  'applications-dbe',
])('%s is not empty', (name) => {
  expect(dataset(name).length).toBeGreaterThan(0);
});
