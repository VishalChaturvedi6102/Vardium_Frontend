import type { GrossToNetInput } from '@/features/calculators/engine/grossToNet'
import {
  calculateEmployerPrivateSubsidy,
  calculateHealthEmployeeRate,
  roundToCents,
} from '@/features/calculators/engine/socialSecurity'
import { getTaxYearParameters } from '@/features/calculators/parameters/taxYearParameters'
import type { TaxYearParameters } from '@/features/calculators/parameters/taxYearTypes'

export type EmployerCostResult = {
  pension: number
  unemployment: number
  health: number
  care: number
  totalSocialSecurity: number
  // Gross salary plus the employer's social security shares
  totalEmployerCost: number
}

const MONTHS_PER_YEAR = 12

type EmployerHealthAndCare = Pick<EmployerCostResult, 'health' | 'care'>

// Private insurance: the employer only pays the subsidy, no statutory shares.
function calculateEmployerHealthAndCare(
  input: GrossToNetInput,
  socialSecurityGross: number,
  parameters: TaxYearParameters,
): EmployerHealthAndCare {
  const { socialSecurity } = parameters
  if (input.privateHealthInsurance) {
    const { monthlyPremium, hasEmployerSubsidy } = input.privateHealthInsurance
    return {
      health: hasEmployerSubsidy
        ? roundToCents(
            calculateEmployerPrivateSubsidy(
              monthlyPremium,
              input.healthAdditionalRatePercent,
              parameters,
            ),
          )
        : 0,
      care: 0,
    }
  }

  const base = Math.min(
    socialSecurityGross,
    socialSecurity.healthCareCeilingYear / MONTHS_PER_YEAR,
  )
  const careRate = input.isSaxony
    ? socialSecurity.careEmployerRateSaxony
    : socialSecurity.careEmployerRate
  return {
    // Health contribution is split equally, so the employer pays the employee's rate
    health: roundToCents(
      base * calculateHealthEmployeeRate(input.healthAdditionalRatePercent, parameters),
    ),
    care: roundToCents(base * careRate),
  }
}

// Regular monthly wage; a non-cash benefit is charged social security but is not part of the cost.
export function calculateEmployerCost(input: GrossToNetInput): EmployerCostResult {
  const parameters = getTaxYearParameters(input.taxYear)
  const { socialSecurity } = parameters
  const socialSecurityGross =
    input.monthlyGross -
    (input.socialSecurityExemptAmount ?? 0) +
    (input.monthlyNonCashBenefit ?? 0)
  const pensionBase = Math.min(
    socialSecurityGross,
    socialSecurity.pensionUnemploymentCeilingYear / MONTHS_PER_YEAR,
  )

  const pension = input.isExemptFromPensionInsurance
    ? 0
    : roundToCents(pensionBase * socialSecurity.pensionEmployerRate)
  const unemployment = input.isExemptFromUnemploymentInsurance
    ? 0
    : roundToCents(pensionBase * socialSecurity.unemploymentEmployerRate)
  const { health, care } = calculateEmployerHealthAndCare(
    input,
    socialSecurityGross,
    parameters,
  )
  const totalSocialSecurity = pension + unemployment + health + care

  return {
    pension,
    unemployment,
    health,
    care,
    totalSocialSecurity,
    totalEmployerCost: input.monthlyGross + totalSocialSecurity,
  }
}
