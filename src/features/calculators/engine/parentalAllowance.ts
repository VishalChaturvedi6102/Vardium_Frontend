import { roundToCents } from '@/features/calculators/engine/socialSecurity'
import type { TaxClass } from '@/features/calculators/engine/taxClass'
import {
  calculateAnnualWageTax,
  toMonthlyShare,
} from '@/features/calculators/engine/wageTax'
import { parentalAllowance } from '@/features/calculators/parameters/parentalAllowance'
import { defaultTaxYearParameters } from '@/features/calculators/parameters/taxYearParameters'

export type ParentalAllowanceInput = {
  // Average monthly gross pay in the twelve months before the birth
  monthlyGross: number
  taxClass: TaxClass
  hasChurchTax: boolean
  // Siblings in the household besides the newborn; siblings under 6 include those under 3
  siblingsUnder3: number
  siblingsUnder6: number
  // Further children of a multiple birth
  additionalBornChildren: number
}

export type ParentalAllowanceResult = {
  // Net income as the parental allowance rules define it
  netIncome: number
  replacementRate: number
  siblingBonus: number
  multipleBirthSurcharge: number
  // Basic parental allowance per month including bonus and surcharge
  monthlyAmount: number
  // Parental allowance Plus per month: half of the basic amount
  plusAmount: number
}

const MONTHS_PER_YEAR = 12

// § 2 Abs. 2 BEEG: 67 %, rising by 0.1 points per full 2 euros below 1,000 € (up to 100 %),
// falling by 0.1 points per full 2 euros above 1,200 € (down to 65 %).
export function calculateReplacementRate(netIncome: number): number {
  const { baseRate, lowIncomeLimit, highIncomeStart, rateStepAmount, rateStep } =
    parentalAllowance
  if (netIncome < lowIncomeLimit) {
    const steps = Math.floor((lowIncomeLimit - netIncome) / rateStepAmount)
    return Math.min(parentalAllowance.maximumRate, baseRate + steps * rateStep)
  }
  if (netIncome <= highIncomeStart) return baseRate

  const steps = Math.floor((netIncome - highIncomeStart) / rateStepAmount)
  return Math.max(parentalAllowance.minimumRate, baseRate - steps * rateStep)
}

// Net income the allowance is based on (§§ 2c, 2e, 2f BEEG): gross minus the employee lump sum,
// wage tax, solidarity surcharge, church tax of 8 % and 21 % flat social contributions.
export function calculateParentalAllowanceNetIncome(
  monthlyGross: number,
  taxClass: TaxClass,
  hasChurchTax: boolean,
): number {
  const { wageTaxAllowances, socialSecurity } = defaultTaxYearParameters
  const annualTax = calculateAnnualWageTax({
    annualGross: roundToCents(monthlyGross * MONTHS_PER_YEAR),
    taxClass,
    childAllowanceCount: 0,
    // One child: no childless surcharge in the provision allowance
    childrenCount: 1,
    healthAdditionalRatePercent: socialSecurity.averageHealthAdditionalRatePercent,
  })

  const income = monthlyGross - wageTaxAllowances.employeeLumpSum / MONTHS_PER_YEAR
  const churchTax = hasChurchTax
    ? toMonthlyShare(annualTax.annualChurchTaxBase) * parentalAllowance.churchTaxRate
    : 0
  const taxes =
    toMonthlyShare(annualTax.annualWageTax) +
    toMonthlyShare(annualTax.annualSolidaritySurcharge) +
    churchTax

  return roundToCents(income - taxes - income * parentalAllowance.socialContributionRate)
}

export const qualifiesForSiblingBonus = (
  siblingsUnder3: number,
  siblingsUnder6: number,
): boolean =>
  siblingsUnder3 >= parentalAllowance.siblingsUnder3ForBonus ||
  siblingsUnder6 >= parentalAllowance.siblingsUnder6ForBonus

export function calculateParentalAllowance(
  input: ParentalAllowanceInput,
): ParentalAllowanceResult {
  const netIncome = calculateParentalAllowanceNetIncome(
    input.monthlyGross,
    input.taxClass,
    input.hasChurchTax,
  )
  const replacementRate = calculateReplacementRate(netIncome)
  const basicAmount = Math.min(
    parentalAllowance.maximumAmount,
    Math.max(
      parentalAllowance.minimumAmount,
      replacementRate * Math.min(netIncome, parentalAllowance.maximumNetIncome),
    ),
  )

  const siblingBonus = qualifiesForSiblingBonus(
    input.siblingsUnder3,
    input.siblingsUnder6,
  )
    ? Math.max(
        basicAmount * parentalAllowance.siblingBonusRate,
        parentalAllowance.siblingBonusMinimum,
      )
    : 0
  const multipleBirthSurcharge =
    input.additionalBornChildren * parentalAllowance.multipleBirthSurcharge
  const monthlyAmount = roundToCents(basicAmount + siblingBonus + multipleBirthSurcharge)

  return {
    netIncome,
    replacementRate,
    siblingBonus: roundToCents(siblingBonus),
    multipleBirthSurcharge,
    monthlyAmount,
    plusAmount: roundToCents(monthlyAmount / 2),
  }
}
