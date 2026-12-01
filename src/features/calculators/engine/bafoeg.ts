import {
  calculateIncomeTax,
  calculateSolidaritySurcharge,
} from '@/features/calculators/engine/incomeTax'
import { roundToCents } from '@/features/calculators/engine/socialSecurity'
import { bafoeg } from '@/features/calculators/parameters/bafoeg'
import { defaultTaxYearParameters } from '@/features/calculators/parameters/taxYearParameters'

export type BafoegInsurance = keyof typeof bafoeg.insuranceSupplement

export type BafoegInput = {
  studentAge: number
  livesWithParents: boolean
  insurance: BafoegInsurance
  childrenUnder14: number
  parentsMarried: boolean
  // Sum of the parents' annual income (Summe der Einkünfte of the tax assessment)
  parentsAnnualIncome: number
  // Children of the parents besides the student that are not funded themselves
  otherChildrenOfParents: number
  ownMonthlyGross: number
  assets: number
}

export type BafoegResult = {
  need: number
  parentsMonthlyIncome: number
  parentsOffset: number
  ownIncomeOffset: number
  assetsOffset: number
  // Support excluding the childcare supplement
  baseAmount: number
  childcareSupplement: number
  monthlyAmount: number
  grant: number
  loan: number
}

const MONTHS_PER_YEAR = 12

export const calculateBafoegNeed = (
  livesWithParents: boolean,
  insurance: BafoegInsurance,
): number =>
  bafoeg.basicNeed +
  (livesWithParents ? bafoeg.housing.withParents : bafoeg.housing.ownHome) +
  bafoeg.insuranceSupplement[insurance]

// Parents' income after social contribution lump sum, income tax and solidarity surcharge, per month.
// The lump sum applies per working parent; the tax is estimated with the tariff (splitting if married).
export function calculateParentsMonthlyIncome(
  annualIncome: number,
  isMarried: boolean,
): number {
  const { specialExpensesLumpSum } = defaultTaxYearParameters.wageTaxAllowances
  const persons = isMarried ? 2 : 1
  const socialFlat = Math.min(
    annualIncome * bafoeg.socialFlatRate,
    bafoeg.socialFlatCeilingPerPerson * persons,
  )
  const taxableIncome = Math.max(
    0,
    annualIncome - socialFlat - specialExpensesLumpSum * persons,
  )
  const incomeTax = calculateIncomeTax(taxableIncome, isMarried)
  const solidaritySurcharge = calculateSolidaritySurcharge(incomeTax, isMarried)

  return (
    Math.max(0, annualIncome - socialFlat - incomeTax - solidaritySurcharge) /
    MONTHS_PER_YEAR
  )
}

function calculateParentsOffset(
  input: BafoegInput,
  parentsMonthlyIncome: number,
): number {
  const { parents } = bafoeg
  const allowance =
    (input.parentsMarried ? parents.allowanceMarried : parents.allowanceSingle) +
    input.otherChildrenOfParents * parents.allowancePerOtherChild
  const offsetRate = Math.max(
    0,
    parents.offsetRate -
      input.otherChildrenOfParents * parents.offsetRateReductionPerChild,
  )
  return Math.max(0, parentsMonthlyIncome - allowance) * offsetRate
}

// Gross income above the Minijob limit, after the social contribution lump sum
const calculateOwnIncomeOffset = (ownMonthlyGross: number): number =>
  Math.max(0, ownMonthlyGross - bafoeg.ownIncomeFreeGross) * (1 - bafoeg.socialFlatRate)

const calculateAssetsOffset = (assets: number, studentAge: number): number => {
  const allowance =
    studentAge >= 30 ? bafoeg.assetAllowance.from30 : bafoeg.assetAllowance.under30
  return Math.max(0, assets - allowance) / bafoeg.approvalPeriodMonths
}

export function calculateBafoeg(input: BafoegInput): BafoegResult {
  const need = calculateBafoegNeed(input.livesWithParents, input.insurance)
  const parentsMonthlyIncome = calculateParentsMonthlyIncome(
    input.parentsAnnualIncome,
    input.parentsMarried,
  )
  const parentsOffset = calculateParentsOffset(input, parentsMonthlyIncome)
  const ownIncomeOffset = calculateOwnIncomeOffset(input.ownMonthlyGross)
  const assetsOffset = calculateAssetsOffset(input.assets, input.studentAge)

  const baseAmount = Math.max(0, need - parentsOffset - ownIncomeOffset - assetsOffset)
  const childcareSupplement = input.childrenUnder14 * bafoeg.childcareSupplement

  return {
    need,
    parentsMonthlyIncome: roundToCents(parentsMonthlyIncome),
    parentsOffset: roundToCents(parentsOffset),
    ownIncomeOffset: roundToCents(ownIncomeOffset),
    assetsOffset: roundToCents(assetsOffset),
    baseAmount: roundToCents(baseAmount),
    childcareSupplement,
    monthlyAmount: roundToCents(baseAmount + childcareSupplement),
    // Half of the support is a loan; the childcare supplement is a grant only
    grant: roundToCents(baseAmount * (1 - bafoeg.loanShare) + childcareSupplement),
    loan: roundToCents(baseAmount * bafoeg.loanShare),
  }
}
