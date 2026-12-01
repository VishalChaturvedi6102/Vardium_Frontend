import type { GrossToNetResult } from '@/features/calculators/engine/grossToNet'
import type { ResultMetric } from '@/features/calculators/types'

const DEDUCTION_IDS = [
  'wageTax',
  'solidaritySurcharge',
  'churchTax',
  'pension',
  'unemployment',
  'health',
  'care',
  'totalDeductions',
] as const

type DeductionId = (typeof DEDUCTION_IDS)[number]

// Optional deductions (e.g. church tax, exempted insurances) only appear when they are charged
const ALWAYS_SHOWN: readonly DeductionId[] = ['wageTax', 'health', 'totalDeductions']

export const buildDeductionMetrics = (
  result: GrossToNetResult,
  labels: Record<DeductionId, string>,
  formatCurrency: (value: number, fractionDigits?: number) => string,
): ResultMetric[] =>
  DEDUCTION_IDS.filter((id) => ALWAYS_SHOWN.includes(id) || result[id] > 0).map((id) => ({
    id,
    label: labels[id],
    value: formatCurrency(result[id], 2),
  }))
