import {
  calculateEmployeeCareRate,
  type CareContributionInput,
  type PrivateHealthInsurance,
} from '@/features/calculators/engine/socialSecurity'
import type { TaxClass } from '@/features/calculators/engine/taxClass'
import type {
  ProvisionAllowanceRules,
  TaxYearParameters,
} from '@/features/calculators/parameters/taxYearTypes'

export type ProvisionAllowanceInput = CareContributionInput & {
  annualGross: number
  taxClass: TaxClass
  healthAdditionalRatePercent: number
  // Undefined = statutory health insurance
  privateHealthInsurance?: PrivateHealthInsurance
  isExemptFromPensionInsurance?: boolean
  isExemptFromUnemploymentInsurance?: boolean
}

type MinimumProvisionRules = Extract<
  ProvisionAllowanceRules,
  { method: 'minimumProvision' }
>

// The PAP rounds the Vorsorgepauschale up to full euros (verified against the BMF interface)
const roundUpToEuros = (amount: number): number => Math.ceil(amount - 1e-9)
const MONTHS_PER_YEAR = 12

const calculatePensionPart = (
  input: ProvisionAllowanceInput,
  { socialSecurity }: TaxYearParameters,
): number =>
  input.isExemptFromPensionInsurance
    ? 0
    : Math.min(input.annualGross, socialSecurity.pensionUnemploymentCeilingYear) *
      socialSecurity.pensionEmployeeRate

// 2026: unemployment insurance counts together with health and care within a 1,900 € cap
function calculateWithUnemploymentInsurance(
  input: ProvisionAllowanceInput,
  parameters: TaxYearParameters,
): number {
  const { socialSecurity, wageTaxAllowances } = parameters
  const { annualGross, taxClass, privateHealthInsurance } = input
  const pensionPart = calculatePensionPart(input, parameters)

  let healthCarePart: number
  if (privateHealthInsurance) {
    healthCarePart =
      taxClass === 6
        ? 0
        : Math.max(
            0,
            (privateHealthInsurance.monthlyPremium -
              privateHealthInsurance.monthlyEmployerSubsidy) *
              MONTHS_PER_YEAR,
          )
  } else {
    const healthCareBase = Math.min(annualGross, socialSecurity.healthCareCeilingYear)
    const healthRate =
      socialSecurity.healthProvisionBaseRate + input.healthAdditionalRatePercent / 200
    healthCarePart =
      healthCareBase * (healthRate + calculateEmployeeCareRate(input, parameters))
  }

  const provisionAllowance = roundUpToEuros(pensionPart + healthCarePart)
  if (input.isExemptFromUnemploymentInsurance || taxClass === 6) return provisionAllowance

  // Höchstbetragsberechnung: unemployment insurance counts within the cap
  const pensionBase = Math.min(annualGross, socialSecurity.pensionUnemploymentCeilingYear)
  const unemploymentPart = pensionBase * socialSecurity.unemploymentEmployeeRate
  const cappedPart = Math.min(
    wageTaxAllowances.provisionCeiling,
    unemploymentPart + healthCarePart,
  )
  return Math.max(provisionAllowance, roundUpToEuros(pensionPart + cappedPart))
}

// 2025, private insurance: premium minus the statutory employer share when the employer subsidises
function calculatePrivateHealthCarePart(
  input: ProvisionAllowanceInput,
  { socialSecurity }: TaxYearParameters,
  rules: MinimumProvisionRules,
  privateHealthInsurance: PrivateHealthInsurance,
): number {
  if (input.taxClass === 6) return 0

  const premium = privateHealthInsurance.monthlyPremium * MONTHS_PER_YEAR
  if (privateHealthInsurance.monthlyEmployerSubsidy <= 0) return premium

  const healthCareBase = Math.min(input.annualGross, socialSecurity.healthCareCeilingYear)
  const employerRate =
    rules.employerAdditionalRate +
    socialSecurity.healthProvisionBaseRate +
    (input.isSaxony
      ? socialSecurity.careEmployerRateSaxony
      : socialSecurity.careEmployerRate)
  return Math.max(0, premium - healthCareBase * employerRate)
}

// 2025: health and care contributions of the Vorsorgepauschale (statutory or private)
function calculateHealthCarePart(
  input: ProvisionAllowanceInput,
  parameters: TaxYearParameters,
  rules: MinimumProvisionRules,
): number {
  const { socialSecurity } = parameters
  if (input.privateHealthInsurance) {
    return calculatePrivateHealthCarePart(
      input,
      parameters,
      rules,
      input.privateHealthInsurance,
    )
  }

  const healthCareBase = Math.min(input.annualGross, socialSecurity.healthCareCeilingYear)
  const healthRate =
    socialSecurity.healthProvisionBaseRate + input.healthAdditionalRatePercent / 200
  return healthCareBase * (healthRate + calculateEmployeeCareRate(input, parameters))
}

// 2025: the larger of (pension + minimum provision) and (pension + health and care)
function calculateWithMinimumProvision(
  input: ProvisionAllowanceInput,
  parameters: TaxYearParameters,
  rules: MinimumProvisionRules,
): number {
  const { socialSecurity } = parameters
  const pensionPart = calculatePensionPart(input, parameters)
  // Without pension insurance the minimum provision is not limited to the ceiling
  const minimumBase = input.isExemptFromPensionInsurance
    ? input.annualGross
    : Math.min(input.annualGross, socialSecurity.pensionUnemploymentCeilingYear)
  const minimumCeiling = input.taxClass === 3 ? rules.ceilingClassThree : rules.ceiling
  const minimumProvision = roundUpToEuros(
    pensionPart + Math.min(rules.minimumRate * minimumBase, minimumCeiling),
  )

  const contributions = roundUpToEuros(
    pensionPart + calculateHealthCarePart(input, parameters, rules),
  )
  return Math.max(minimumProvision, contributions)
}

// Vorsorgepauschale (UPEVP) by the rules of the tax year
export const calculateProvisionAllowance = (
  input: ProvisionAllowanceInput,
  parameters: TaxYearParameters,
): number => {
  const rules = parameters.provisionAllowance
  return rules.method === 'minimumProvision'
    ? calculateWithMinimumProvision(input, parameters, rules)
    : calculateWithUnemploymentInsurance(input, parameters)
}
