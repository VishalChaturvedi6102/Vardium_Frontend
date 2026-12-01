import {
  calculateGrossToNet,
  type GrossToNetInput,
  type GrossToNetResult,
} from '@/features/calculators/engine/grossToNet'
import { roundToCents } from '@/features/calculators/engine/socialSecurity'

// `monthlyGross` is the gross at the current working hours.
export type PartTimeInput = GrossToNetInput & {
  currentWeeklyHours: number
  newWeeklyHours: number
}

export type PartTimeResult = {
  current: GrossToNetResult
  changed: GrossToNetResult
  grossDifference: number
  netDifference: number
}

// Gross scales pro rata with the weekly hours (more hours raise it the same way).
export function calculatePartTime({
  currentWeeklyHours,
  newWeeklyHours,
  ...input
}: PartTimeInput): PartTimeResult {
  const current = calculateGrossToNet(input)
  const changed = calculateGrossToNet({
    ...input,
    monthlyGross: roundToCents(
      (input.monthlyGross * newWeeklyHours) / currentWeeklyHours,
    ),
  })

  return {
    current,
    changed,
    grossDifference: changed.monthlyGross - current.monthlyGross,
    netDifference: changed.monthlyNet - current.monthlyNet,
  }
}
