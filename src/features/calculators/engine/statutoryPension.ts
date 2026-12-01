import { calculateYearlyPensionPoints } from '@/features/calculators/engine/pensionPoints'
import {
  getRetirementAge,
  type RetirementAge,
} from '@/features/calculators/engine/retirementAge'
import { roundToCents } from '@/features/calculators/engine/socialSecurity'
import { statutoryPension } from '@/features/calculators/parameters/statutoryPension'
import { defaultTaxYearParameters } from '@/features/calculators/parameters/taxYearParameters'

export type StatutoryPensionInput = {
  currentPoints: number
  birthYear: number
  annualGross: number
  salaryGrowthPercent: number
  inflationPercent: number
  // Yearly rise of the pension value; average wage and contribution ceiling grow at the same rate
  pensionAdjustmentPercent: number
  // Calendar year of the calculation (this year's income still earns points)
  referenceYear: number
}

export type StatutoryPensionResult = {
  retirementAge: RetirementAge
  yearsToRetirement: number
  totalPoints: number
  // Monthly pension at retirement in future euros
  monthlyPension: number
  // The amounts below are in today's purchasing power
  monthlyPensionToday: number
  lastMonthlyGross: number
  pensionGap: number
}

const MONTHS_PER_YEAR = 12
const toGrowthFactor = (percent: number): number => 1 + percent / 100

// Points of the years still to work; the last year counts only for the months before retirement.
function calculateFuturePoints(
  input: StatutoryPensionInput,
  yearsToRetirement: number,
): number {
  const { pensionUnemploymentCeilingYear: ceiling } =
    defaultTaxYearParameters.socialSecurity
  const elapsedYears = Math.max(0, input.referenceYear - statutoryPension.valuesYear)
  const wageGrowth = toGrowthFactor(input.pensionAdjustmentPercent)
  const salaryGrowth = toGrowthFactor(input.salaryGrowthPercent)

  let points = 0
  for (let year = 0; year < Math.ceil(yearsToRetirement); year += 1) {
    const wageIndex = wageGrowth ** (elapsedYears + year)
    const yearShare = Math.min(1, yearsToRetirement - year)
    points +=
      yearShare *
      calculateYearlyPensionPoints(
        input.annualGross * salaryGrowth ** year,
        ceiling * wageIndex,
        statutoryPension.averageWage * wageIndex,
      )
  }
  return points
}

export function calculateStatutoryPension(
  input: StatutoryPensionInput,
): StatutoryPensionResult {
  const retirementAge = getRetirementAge(input.birthYear)
  const retirementYear =
    input.birthYear +
    (retirementAge.years * MONTHS_PER_YEAR + retirementAge.months) / MONTHS_PER_YEAR
  const yearsToRetirement = Math.max(0, retirementYear - input.referenceYear)

  const totalPoints =
    input.currentPoints + calculateFuturePoints(input, yearsToRetirement)
  const elapsedYears = Math.max(0, input.referenceYear - statutoryPension.valuesYear)
  const pensionValueAtRetirement =
    statutoryPension.pensionValue *
    toGrowthFactor(input.pensionAdjustmentPercent) ** (elapsedYears + yearsToRetirement)
  const inflationFactor = toGrowthFactor(input.inflationPercent) ** yearsToRetirement

  const monthlyPension = totalPoints * pensionValueAtRetirement
  const monthlyPensionToday = monthlyPension / inflationFactor
  const lastMonthlyGross =
    (input.annualGross * toGrowthFactor(input.salaryGrowthPercent) ** yearsToRetirement) /
    MONTHS_PER_YEAR /
    inflationFactor

  return {
    retirementAge,
    yearsToRetirement,
    totalPoints,
    monthlyPension: roundToCents(monthlyPension),
    monthlyPensionToday: roundToCents(monthlyPensionToday),
    lastMonthlyGross: roundToCents(lastMonthlyGross),
    pensionGap: roundToCents(lastMonthlyGross - monthlyPensionToday),
  }
}
