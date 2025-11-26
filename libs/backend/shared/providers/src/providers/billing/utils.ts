export function mapMonthsFromPeriod(period: string): number {
  if (period === 'monthly') return 1
  if (period === 'quarterly') return 3
  if (period === 'semiannually') return 6

  return 1
}
