import { roundToCents } from '@/features/calculators/engine/socialSecurity'
import { calculateAnnualWageTax } from '@/features/calculators/engine/wageTax'
import type { TaxClass } from '@/features/calculators/engine/taxClass'
import { getTaxYearParameters } from '@/features/calculators/parameters/taxYearParameters'
import type { TaxYear } from '@/features/calculators/parameters/taxYearTypes'

export type CommuterAllowanceInput = {
  taxYear: TaxYear
  // Full kilometres of the shortest road connection, one way
  oneWayKm: number
  workingDays: number
  usesOwnCar: boolean
  // Work-related expenses besides the commute
  otherWorkExpenses: number
  annualGross: number
  taxClass: TaxClass
}

export type CommuterAllowanceResult = {
  dailyAllowance: number
  allowance: number
  // What the commute deducts beyond the employee lump sum
  additionalDeduction: number
  // Wage tax saved per year
  taxSaving: number
}

export function calculateCommuterAllowance(
  input: CommuterAllowanceInput,
): CommuterAllowanceResult {
  const parameters = getTaxYearParameters(input.taxYear)
  const { commuterAllowance, wageTaxAllowances, socialSecurity } = parameters

  const shortKm = Math.min(input.oneWayKm, commuterAllowance.shortDistanceKm)
  const longKm = input.oneWayKm - shortKm
  const dailyAllowance = roundToCents(
    shortKm * commuterAllowance.shortDistanceRate +
      longKm * commuterAllowance.longDistanceRate,
  )
  const uncappedAllowance = roundToCents(dailyAllowance * input.workingDays)
  const allowance = input.usesOwnCar
    ? uncappedAllowance
    : Math.min(uncappedAllowance, commuterAllowance.maximumWithoutOwnCar)

  // The employee lump sum is deducted anyway; only expenses above it lower the tax
  const deductibleExpenses = (expenses: number): number =>
    Math.max(expenses, wageTaxAllowances.employeeLumpSum)
  const additionalDeduction =
    deductibleExpenses(input.otherWorkExpenses + allowance) -
    deductibleExpenses(input.otherWorkExpenses)

  const calculateWageTax = (annualTaxAllowance: number): number =>
    calculateAnnualWageTax(
      {
        annualGross: input.annualGross,
        taxClass: input.taxClass,
        childAllowanceCount: 0,
        childrenCount: 0,
        healthAdditionalRatePercent: socialSecurity.averageHealthAdditionalRatePercent,
        annualTaxAllowance,
      },
      parameters,
    ).annualWageTax

  return {
    dailyAllowance,
    allowance,
    additionalDeduction,
    taxSaving: calculateWageTax(0) - calculateWageTax(additionalDeduction),
  }
}
