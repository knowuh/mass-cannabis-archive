import fs from 'node:fs/promises';
import path from 'node:path';

/** The CCC publishes city names in upper case; "WEST SPRINGFIELD" -> "West Springfield". */
export function toTitleCase(name: string): string {
  if (name !== name.toUpperCase()) return name;
  return name
    .toLowerCase()
    .replace(/(^|[\s-])([a-z])/g, (_, lead, letter) => lead + letter.toUpperCase());
}

export async function getLocalTaxRate(city: string) {
  const ratesPath = path.join(process.cwd(), 'data/ref/local-option-rates.json');
  const { rates, sourceUrl, downloaded } = JSON.parse(await fs.readFile(ratesPath, 'utf-8'));
  const town = rates.find((r) => r.municipality.toLowerCase() === city.toLowerCase());
  return { town, sourceUrl, downloaded };
}

export async function getEnrichedLicenses() {
  const licensesPath = path.join(process.cwd(), 'data/ccc/current/licenses.json');
  const zipsPath = path.join(process.cwd(), 'data/ccc/ma-zips.json');

  const rawLicenses = await fs.readFile(licensesPath, 'utf-8');
  const licenses = JSON.parse(rawLicenses);

  let zipMap = {};
  try {
    const rawZips = await fs.readFile(zipsPath, 'utf-8');
    zipMap = JSON.parse(rawZips);
  } catch (e) {
    console.error('Failed to load zip map:', e);
  }

  return licenses.map((l) => {
    const zip = l.ESTABLISHMENT_ZIP;
    const enrichedCity = l.ESTABLISHMENT_CITY || zipMap[zip] || 'Unknown';
    return {
      ...l,
      ESTABLISHMENT_CITY: toTitleCase(enrichedCity),
    };
  });
}
