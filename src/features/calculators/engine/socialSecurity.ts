import { defaultTaxYearParameters } from '@/features/calculators/parameters/taxYearParameters'
import type { TaxYearParameters } from '@/features/calculators/parameters/taxYearTypes'

export type CareContributionInput = {
  childrenCount: number
  isSaxony?: boolean
  // Undefined = surcharge applies (age unknown)
  age?: number
}

export type PrivateHealthInsurance = {
  monthlyPremium: number
  monthlyEmployerSubsidy: number
}

export const roundToCents = (amount: number): number => Math.round(amount * 100) / 100

const MONTHS_PER_YEAR = 12

const isChildlessSurchargeDue = (
  { childrenCount, age }: CareContributionInput,
  { socialSecurity }: TaxYearParameters,
): boolean =>
  childrenCount === 0 &&
  (age === undefined || age >= socialSecurity.careChildlessSurchargeMinAge)

// Employee share of the care insurance rate: childless surcharge or discount for 2nd–5th child.
export function calculateEmployeeCareRate(
  input: CareContributionInput,
  parameters: TaxYearParameters = defaultTaxYearParameters,
): number {
  const { socialSecurity } = parameters
  const baseRate = input.isSaxony
    ? socialSecurity.careEmployeeRateSaxony
    : socialSecurity.careEmployeeRate

  if (isChildlessSurchargeDue(input, parameters))
    return baseRate + socialSecurity.careChildlessSurcharge
  if (input.childrenCount === 0) return baseRate

  const discountedChildren = Math.min(
    input.childrenCount - 1,
    socialSecurity.careMaxDiscountedChildren,
  )
  return baseRate - discountedChildren * socialSecurity.careDiscountPerChild
}

export const calculateHealthEmployeeRate = (
  additionalRatePercent: number,
  { socialSecurity }: TaxYearParameters = defaultTaxYearParameters,
): number => socialSecurity.healthGeneralRate / 2 + additionalRatePercent / 100 / 2

// Employer subsidy to private insurance: half of the premium, capped at the employer share
// of the maximum statutory contribution.
export function calculateEmployerPrivateSubsidy(
  monthlyPremium: number,
  healthAdditionalRatePercent: number,
  parameters: TaxYearParameters = defaultTaxYearParameters,
): number {
  const { socialSecurity } = parameters
  const maximumSubsidy =
    (socialSecurity.healthCareCeilingYear / MONTHS_PER_YEAR) *
    (calculateHealthEmployeeRate(healthAdditionalRatePercent, parameters) +
      socialSecurity.careEmployeeRate)
  return Math.min(monthlyPremium / 2, maximumSubsidy)
}

export type EmployeeSocialSecurityInput = CareContributionInput & {
  monthlyGross: number
  healthAdditionalRatePercent: number
  // Undefined = statutory health insurance
  privateHealthInsurance?: PrivateHealthInsurance
  isExemptFromPensionInsurance?: boolean
  isExemptFromUnemploymentInsurance?: boolean
}

export type EmployeeSocialSecurityResult = {
  pension: number
  unemployment: number
  health: number
  care: number
  total: number
}

type HealthAndCare = Pick<EmployeeSocialSecurityResult, 'health' | 'care'>

// Private premium already includes the care insurance, so care is shown as 0.
function calculateHealthAndCare(
  input: EmployeeSocialSecurityInput,
  parameters: TaxYearParameters,
): HealthAndCare {
  if (input.privateHealthInsurance) {
    const { monthlyPremium, monthlyEmployerSubsidy } = input.privateHealthInsurance
    return { health: Math.max(0, monthlyPremium - monthlyEmployerSubsidy), care: 0 }
  }

  const healthBase = Math.min(
    input.monthlyGross,
    parameters.socialSecurity.healthCareCeilingYear / MONTHS_PER_YEAR,
  )
  return {
    health: roundToCents(
      healthBase *
        calculateHealthEmployeeRate(input.healthAdditionalRatePercent, parameters),
    ),
    care: roundToCents(healthBase * calculateEmployeeCareRate(input, parameters)),
  }
}

// Monthly employee contributions, capped at the contribution ceilings.
export function calculateEmployeeSocialSecurity(
  input: EmployeeSocialSecurityInput,
  parameters: TaxYearParameters = defaultTaxYearParameters,
): EmployeeSocialSecurityResult {
  const { socialSecurity } = parameters
  const pensionBase = Math.min(
    input.monthlyGross,
    socialSecurity.pensionUnemploymentCeilingYear / MONTHS_PER_YEAR,
  )

  const pension = input.isExemptFromPensionInsurance
    ? 0
    : roundToCents(pensionBase * socialSecurity.pensionEmployeeRate)
  const unemployment = input.isExemptFromUnemploymentInsurance
    ? 0
    : roundToCents(pensionBase * socialSecurity.unemploymentEmployeeRate)
  const { health, care } = calculateHealthAndCare(input, parameters)

  return {
    pension,
    unemployment,
    health,
    care,
    total: pension + unemployment + health + care,
  }
}
