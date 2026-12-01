export type GrossPeriod = 'month' | 'year'

export const MONTHS_PER_YEAR = 12

export const toMonthlyAmount = (amount: number, period: GrossPeriod): number =>
  period === 'year' ? amount / MONTHS_PER_YEAR : amount
