/** Count of licenses that commenced operations, by month. Dates are YYYY-MM-DD. */
export function licensesStartedByMonth(
  licenses: { COMMENCE_OPERATIONS_DATE?: string }[],
): { date: string; count: number }[] {
  const months = new Map<string, number>();
  for (const { COMMENCE_OPERATIONS_DATE: started } of licenses) {
    if (!started) continue;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(started)) throw new Error(`Date is not YYYY-MM-DD: ${started}`);
    const month = started.slice(0, 7);
    months.set(month, (months.get(month) ?? 0) + 1);
  }
  return [...months]
    .map(([date, count]) => ({ date, count }))
    .sort((a, b) => a.date.localeCompare(b.date));
}
