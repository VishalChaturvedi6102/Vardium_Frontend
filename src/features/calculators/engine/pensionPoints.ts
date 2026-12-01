import { roundToCents } from '@/features/calculators/engine/socialSecurity'
import { statutoryPension } from '@/features/calculators/parameters/statutoryPension'
import { defaultTaxYearParameters } from '@/features/calculators/parameters/taxYearParameters'

export type PensionPointsInput = {
  annualGross: number
  // Years with this income
  years: number
}

export type PensionPointsResult = {
  pointsPerYear: number
  totalPoints: number
  // Monthly pension these points are worth at today's pension value
  monthlyPension: number
}

const POINTS_FACTOR = 10 ** statutoryPension.pointsDecimals
const roundPoints = (points: number): number =>
  Math.round(points * POINTS_FACTOR) / POINTS_FACTOR

// Points of one year: income up to the contribution ceiling divided by the average wage.
export function calculateYearlyPensionPoints(
  annualGross: number,
  ceiling: number = defaultTaxYearParameters.socialSecurity
    .pensionUnemploymentCeilingYear,
  averageWage: number = statutoryPension.averageWage,
): number {
  return roundPoints(Math.min(annualGross, ceiling) / averageWage)
}

export function calculatePensionPoints({
  annualGross,
  years,
}: PensionPointsInput): PensionPointsResult {
  const pointsPerYear = calculateYearlyPensionPoints(annualGross)
  const totalPoints = roundPoints(pointsPerYear * years)

  return {
    pointsPerYear,
    totalPoints,
    monthlyPension: roundToCents(totalPoints * statutoryPension.pensionValue),
  }
}
