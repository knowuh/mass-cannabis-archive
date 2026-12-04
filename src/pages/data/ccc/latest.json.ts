import { getEnrichedLicenses } from '../../../utils/data';

/** The data browser's license file, generated from data/ccc/current at build time. Never commit a copy. */
export async function GET() {
  return new Response(JSON.stringify(await getEnrichedLicenses()), {
    headers: { 'Content-Type': 'application/json' },
  });
}
