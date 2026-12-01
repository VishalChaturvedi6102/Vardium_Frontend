import { retirementAge } from '@/features/calculators/parameters/statutoryPension'

export type RetirementAge = { years: number; months: number }

const MONTHS_PER_YEAR = 12

function getRetirementAgeInMonths(birthYear: number): number {
  const {
    baseMonths,
    firstStepBirthYear,
    lastOneMonthStepBirthYear,
    lastTwoMonthStepBirthYear,
    finalMonths,
  } = retirementAge
  if (birthYear < firstStepBirthYear) return baseMonths

  const oneMonthSteps =
    Math.min(birthYear, lastOneMonthStepBirthYear) - firstStepBirthYear + 1
  if (birthYear <= lastOneMonthStepBirthYear) return baseMonths + oneMonthSteps
  if (birthYear > lastTwoMonthStepBirthYear) return finalMonths

  const twoMonthSteps = birthYear - lastOneMonthStepBirthYear
  return baseMonths + oneMonthSteps + 2 * twoMonthSteps
}

// Regelaltersgrenze of the statutory pension by birth year
export function getRetirementAge(birthYear: number): RetirementAge {
  const totalMonths = getRetirementAgeInMonths(birthYear)
  return {
    years: Math.floor(totalMonths / MONTHS_PER_YEAR),
    months: totalMonths % MONTHS_PER_YEAR,
  }
}
