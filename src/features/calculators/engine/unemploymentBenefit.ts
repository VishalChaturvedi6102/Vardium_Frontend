import { calculateBenefitNetPay } from '@/features/calculators/engine/benefitNetPay'
import { roundToCents } from '@/features/calculators/engine/socialSecurity'
import type { TaxClass } from '@/features/calculators/engine/taxClass'
import { defaultTaxYearParameters } from '@/features/calculators/parameters/taxYearParameters'
import {
  benefitNetPay,
  benefitRates,
  unemploymentBenefit,
} from '@/features/calculators/parameters/unemploymentBenefit'

export type UnemploymentBenefitInput = {
  // Average monthly gross pay before the unemployment
  monthlyGross: number
  taxClass: TaxClass
  hasChild: boolean
  age: number
  // Months in compulsory insurance within the reference period
  insuredMonths: number
}

export type UnemploymentBenefitResult = {
  // Without at least 12 insured months there is no claim
  isEntitled: boolean
  // Pauschaliertes Nettoentgelt per month (30 days)
  netPay: number
  dailyAmount: number
  monthlyAmount: number
  durationMonths: number
  totalAmount: number
}

// § 147 SGB III: duration by insured months and age
export function getUnemploymentBenefitMonths(insuredMonths: number, age: number): number {
  const standard = unemploymentBenefit.durationSteps.find(
    (step) => insuredMonths >= step.insuredMonths,
  )
  const older = unemploymentBenefit.olderDurationSteps.find(
    (step) => age >= step.minAge && insuredMonths >= step.insuredMonths,
  )
  return Math.max(standard?.months ?? 0, older?.months ?? 0)
}

export function calculateUnemploymentBenefit(
  input: UnemploymentBenefitInput,
): UnemploymentBenefitResult {
  const { daysPerMonth } = benefitNetPay
  const { pensionUnemploymentCeilingYear } = defaultTaxYearParameters.socialSecurity
  // Daily assessment pay: gross per calendar day, capped at the daily pension ceiling
  const dailyAssessment = Math.min(
    (input.monthlyGross * 12) / unemploymentBenefit.daysPerYear,
    pensionUnemploymentCeilingYear / 12 / daysPerMonth,
  )

  const netPay = calculateBenefitNetPay(dailyAssessment * daysPerMonth, input.taxClass)
  const rate = input.hasChild ? benefitRates.increased : benefitRates.standard
  const dailyAmount = roundToCents((netPay / daysPerMonth) * rate)
  const monthlyAmount = roundToCents(dailyAmount * daysPerMonth)
  const durationMonths = getUnemploymentBenefitMonths(input.insuredMonths, input.age)

  return {
    isEntitled: durationMonths > 0,
    netPay,
    dailyAmount,
    monthlyAmount,
    durationMonths,
    totalAmount: monthlyAmount * durationMonths,
  }
}
