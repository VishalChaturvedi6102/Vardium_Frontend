import { describe, expect, it } from 'vitest'
import {
  calculateStatutoryPension,
  type StatutoryPensionInput,
} from '@/features/calculators/engine/statutoryPension'

// Average-wage earner: with salary and average wage growing alike, every year earns exactly one point
const averageEarner: StatutoryPensionInput = {
  currentPoints: 0,
  birthYear: 1980,
  annualGross: 51_944,
  salaryGrowthPercent: 0,
  inflationPercent: 0,
  pensionAdjustmentPercent: 0,
  referenceYear: 2026,
}

const resultFor = (override: Partial<StatutoryPensionInput>) =>
  calculateStatutoryPension({ ...averageEarner, ...override })

describe('statutory pension forecast', () => {
  it('adds one point per remaining year and values them at the pension value', () => {
    // Born 1980 → retires at 67 in 2047: 21 years from 2026 on; 21 × 42.52 = 892.92
    expect(resultFor({})).toMatchObject({
      retirementAge: { years: 67, months: 0 },
      yearsToRetirement: 21,
      totalPoints: 21,
      monthlyPension: 892.92,
      monthlyPensionToday: 892.92,
    })
  })

  it('compares the pension with the last monthly gross salary', () => {
    const result = resultFor({})
    expect(result.lastMonthlyGross).toBe(4328.67)
    expect(result.pensionGap).toBe(3435.75)
  })

  it('adds the points already earned', () => {
    expect(resultFor({ currentPoints: 10 }).totalPoints).toBe(31)
  })

  it('grows the pension with the adjustment and discounts it with inflation', () => {
    const growth = {
      salaryGrowthPercent: 3,
      pensionAdjustmentPercent: 3,
      inflationPercent: 2,
    }
    const result = resultFor(growth)
    const nominal = 21 * 42.52 * 1.03 ** 21

    expect(result.totalPoints).toBe(21)
    expect(result.monthlyPension).toBeCloseTo(nominal, 2)
    expect(result.monthlyPensionToday).toBeCloseTo(nominal / 1.02 ** 21, 2)
  })

  it('earns fewer points when the salary lags behind the average wage', () => {
    const lagging = resultFor({ salaryGrowthPercent: 1, pensionAdjustmentPercent: 3 })
    expect(lagging.totalPoints).toBeLessThan(21)
    expect(lagging.totalPoints).toBeGreaterThan(15)
  })

  it('counts income only up to the contribution ceiling', () => {
    const result = resultFor({ annualGross: 250_000 })
    expect(result.totalPoints).toBeCloseTo(21 * 1.9521, 6)
  })

  it('counts the last year only for the months before retirement', () => {
    // Born 1961 → retires at 66 years and 6 months in mid 2027: 1.5 years from 2026
    const result = resultFor({ birthYear: 1961 })
    expect(result.retirementAge).toEqual({ years: 66, months: 6 })
    expect(result.yearsToRetirement).toBe(1.5)
    expect(result.totalPoints).toBe(1.5)
  })

  it('adds no points for people who have reached the retirement age', () => {
    const result = resultFor({ birthYear: 1950, currentPoints: 30 })
    expect(result.yearsToRetirement).toBe(0)
    expect(result.totalPoints).toBe(30)
    // 30 × 42.52
    expect(result.monthlyPension).toBe(1275.6)
    expect(result.lastMonthlyGross).toBe(4328.67)
  })

  it('moves the 2026 values forward with the adjustment for a later reference year', () => {
    // In 2027 the average wage is 3 % higher; this salary equals it, so every year earns one point
    const result = resultFor({
      salaryGrowthPercent: 3,
      pensionAdjustmentPercent: 3,
      annualGross: 51_944 * 1.03,
      referenceYear: 2027,
    })

    // 20 years left; the pension value has grown by 21 adjustments until retirement
    expect(result.totalPoints).toBe(20)
    expect(result.monthlyPension).toBeCloseTo(20 * 42.52 * 1.03 ** 21, 2)
  })
})
