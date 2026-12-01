import { roundToCents } from '@/features/calculators/engine/socialSecurity'
import { statutoryPension } from '@/features/calculators/parameters/statutoryPension'
import { survivorPension } from '@/features/calculators/parameters/survivorPension'

export type SurvivorPensionType = 'large' | 'small'

export type SurvivorPensionInput = {
  // Monthly pension the deceased received or would have received
  deceasedMonthlyPension: number
  pensionType: SurvivorPensionType
  isOldLaw: boolean
  // Own monthly net income, including own pensions
  ownNetIncome: number
  // Children entitled to an orphan's pension
  orphanChildren: number
}

export type SurvivorPensionResult = {
  // Pension after the first three months, before income offset
  grossPension: number
  // Own income that is not offset
  incomeAllowance: number
  offsetAmount: number
  // Pension after the first three months, after income offset
  monthlyPension: number
  // First three months (Sterbevierteljahr): full pension of the deceased, no offset
  firstThreeMonthsPension: number
}

function getPensionRate({ pensionType, isOldLaw }: SurvivorPensionInput): number {
  if (pensionType === 'small') return survivorPension.smallRate
  return isOldLaw ? survivorPension.largeRateOldLaw : survivorPension.largeRate
}

// § 97 SGB VI: own income above 26.4 pension values (plus 5.6 per orphan) is offset by 40 %
export function calculateSurvivorPension(
  input: SurvivorPensionInput,
): SurvivorPensionResult {
  const grossPension = input.deceasedMonthlyPension * getPensionRate(input)
  const incomeAllowance =
    (survivorPension.allowanceInPensionValues +
      input.orphanChildren * survivorPension.childAllowanceInPensionValues) *
    statutoryPension.pensionValue
  const offsetAmount = Math.min(
    grossPension,
    Math.max(0, input.ownNetIncome - incomeAllowance) * survivorPension.offsetRate,
  )

  return {
    grossPension: roundToCents(grossPension),
    incomeAllowance: roundToCents(incomeAllowance),
    offsetAmount: roundToCents(offsetAmount),
    monthlyPension: roundToCents(grossPension - offsetAmount),
    firstThreeMonthsPension: roundToCents(input.deceasedMonthlyPension),
  }
}
