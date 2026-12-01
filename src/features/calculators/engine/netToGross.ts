import {
  calculateGrossToNet,
  type GrossToNetInput,
  type GrossToNetResult,
} from '@/features/calculators/engine/grossToNet'
import { SUPPORTED_MONTHLY_GROSS } from '@/features/calculators/parameters/supportedGross'

export type NetToGrossInput = Omit<GrossToNetInput, 'monthlyGross'> & {
  monthlyNet: number
}

const CENTS_PER_EURO = 100
// One cent of gross changes the net by well under this
const NET_TOLERANCE = 0.05

// Inverse of calculateGrossToNet: the lowest gross (to the cent) whose net reaches the target.
// Net rises with gross, so a bisection works. Null when the target lies outside the supported range.
export function calculateNetToGross({
  monthlyNet,
  ...input
}: NetToGrossInput): GrossToNetResult | null {
  const calculateAt = (cents: number): GrossToNetResult =>
    calculateGrossToNet({ ...input, monthlyGross: cents / CENTS_PER_EURO })

  const minCents = SUPPORTED_MONTHLY_GROSS.min * CENTS_PER_EURO
  let low = minCents
  let high = SUPPORTED_MONTHLY_GROSS.max * CENTS_PER_EURO
  if (calculateAt(high).monthlyNet < monthlyNet) return null

  while (low < high) {
    const middle = Math.floor((low + high) / 2)
    if (calculateAt(middle).monthlyNet >= monthlyNet) high = middle
    else low = middle + 1
  }

  const result = calculateAt(low)
  // At the lower limit the target may be below what the smallest supported gross pays out
  return low === minCents && result.monthlyNet - monthlyNet > NET_TOLERANCE
    ? null
    : result
}
