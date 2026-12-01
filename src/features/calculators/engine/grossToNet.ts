import { calculateChurchTax } from '@/features/calculators/engine/incomeTax'
import {
  calculateEmployeeSocialSecurity,
  calculateEmployerPrivateSubsidy,
  roundToCents,
  type PrivateHealthInsurance,
} from '@/features/calculators/engine/socialSecurity'
import type { TaxClass } from '@/features/calculators/engine/taxClass'
import { getTaxYearParameters } from '@/features/calculators/parameters/taxYearParameters'
import type {
  TaxYear,
  TaxYearParameters,
} from '@/features/calculators/parameters/taxYearTypes'
import {
  calculateAnnualWageTax,
  toMonthlyShare,
} from '@/features/calculators/engine/wageTax'

export type PrivateHealthInsuranceInput = {
  monthlyPremium: number
  hasEmployerSubsidy: boolean
}

export type GrossToNetInput = {
  // Undefined = default tax year
  taxYear?: TaxYear
  monthlyGross: number
  taxClass: TaxClass
  childAllowanceCount: number
  childrenCount: number
  churchTaxRatePercent: number
  healthAdditionalRatePercent: number
  isSaxony: boolean
  // Undefined = age unknown (childless care surcharge applies)
  age?: number
  // Undefined = statutory health insurance (compulsory or voluntary)
  privateHealthInsurance?: PrivateHealthInsuranceInput
  isExemptFromPensionInsurance?: boolean
  isExemptFromUnemploymentInsurance?: boolean
  // Lohnsteuer-Freibetrag on the tax card
  annualTaxAllowance?: number
  // Non-cash benefit (e.g. company car): taxed and charged social security, but not paid out
  monthlyNonCashBenefit?: number
  // Parts of the gross that are free of wage tax / social security (e.g. company pension)
  taxExemptAmount?: number
  socialSecurityExemptAmount?: number
}

export type GrossToNetResult = {
  monthlyGross: number
  wageTax: number
  solidaritySurcharge: number
  churchTax: number
  pension: number
  unemployment: number
  health: number
  care: number
  totalDeductions: number
  monthlyNet: number
}

function toPrivateHealthInsurance(
  { privateHealthInsurance, healthAdditionalRatePercent }: GrossToNetInput,
  parameters: TaxYearParameters,
): PrivateHealthInsurance | undefined {
  if (!privateHealthInsurance) return undefined
  const { monthlyPremium, hasEmployerSubsidy } = privateHealthInsurance
  return {
    monthlyPremium,
    monthlyEmployerSubsidy: hasEmployerSubsidy
      ? calculateEmployerPrivateSubsidy(
          monthlyPremium,
          healthAdditionalRatePercent,
          parameters,
        )
      : 0,
  }
}

type InsuranceInput = Pick<
  GrossToNetInput,
  | 'healthAdditionalRatePercent'
  | 'childrenCount'
  | 'isSaxony'
  | 'age'
  | 'isExemptFromPensionInsurance'
  | 'isExemptFromUnemploymentInsurance'
> & { privateHealthInsurance?: PrivateHealthInsurance }

type MonthlyTaxes = Pick<
  GrossToNetResult,
  'wageTax' | 'solidaritySurcharge' | 'churchTax'
>

function calculateMonthlyTaxes(
  input: GrossToNetInput,
  taxableMonthlyGross: number,
  insurance: InsuranceInput,
  parameters: TaxYearParameters,
): MonthlyTaxes {
  const annualTax = calculateAnnualWageTax(
    {
      ...insurance,
      // Whole cents: avoids binary drift right at euro boundaries of the tax tariff
      annualGross: Math.round(taxableMonthlyGross * 12 * 100) / 100,
      taxClass: input.taxClass,
      childAllowanceCount: input.childAllowanceCount,
      annualTaxAllowance: input.annualTaxAllowance,
    },
    parameters,
  )
  const churchTaxBase = toMonthlyShare(annualTax.annualChurchTaxBase)

  return {
    wageTax: toMonthlyShare(annualTax.annualWageTax),
    solidaritySurcharge: toMonthlyShare(annualTax.annualSolidaritySurcharge),
    churchTax: roundToCents(
      calculateChurchTax(churchTaxBase, input.churchTaxRatePercent),
    ),
  }
}

// Regular monthly wage of an employee (no one-off payments, no mini/midijob).
export function calculateGrossToNet(input: GrossToNetInput): GrossToNetResult {
  const parameters = getTaxYearParameters(input.taxYear)
  const nonCashBenefit = input.monthlyNonCashBenefit ?? 0
  const insurance: InsuranceInput = {
    ...input,
    privateHealthInsurance: toPrivateHealthInsurance(input, parameters),
  }
  const taxes = calculateMonthlyTaxes(
    input,
    input.monthlyGross - (input.taxExemptAmount ?? 0) + nonCashBenefit,
    insurance,
    parameters,
  )
  const socialSecurity = calculateEmployeeSocialSecurity(
    {
      ...insurance,
      monthlyGross:
        input.monthlyGross - (input.socialSecurityExemptAmount ?? 0) + nonCashBenefit,
    },
    parameters,
  )
  const totalDeductions =
    taxes.wageTax + taxes.solidaritySurcharge + taxes.churchTax + socialSecurity.total

  return {
    ...taxes,
    monthlyGross: input.monthlyGross,
    pension: socialSecurity.pension,
    unemployment: socialSecurity.unemployment,
    health: socialSecurity.health,
    care: socialSecurity.care,
    totalDeductions,
    monthlyNet: input.monthlyGross - totalDeductions,
  }
}
