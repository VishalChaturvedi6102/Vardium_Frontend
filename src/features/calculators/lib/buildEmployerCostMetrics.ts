import type { EmployerCostResult } from '@/features/calculators/engine/employerCost'
import type { ResultMetric } from '@/features/calculators/types'

const EMPLOYER_SHARE_IDS = ['pension', 'unemployment', 'health', 'care'] as const

type EmployerShareId = (typeof EMPLOYER_SHARE_IDS)[number]

// One row per employer share; shares the employer does not pay (e.g. exempted insurance) are left out.
export const buildEmployerCostMetrics = (
  result: EmployerCostResult,
  labels: Record<EmployerShareId, string>,
  formatCurrency: (value: number, fractionDigits?: number) => string,
): ResultMetric[] =>
  EMPLOYER_SHARE_IDS.filter((id) => result[id] > 0).map((id) => ({
    id,
    label: labels[id],
    value: formatCurrency(result[id], 2),
  }))
