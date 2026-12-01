import { describe, expect, it } from 'vitest'
import { calculatePensionPoints } from '@/features/calculators/engine/pensionPoints'

// 2026: average wage 51,944 €, contribution ceiling 101,400 €, pension value 42.52 € per point
describe('pension points', () => {
  it('gives exactly one point for the average wage', () => {
    expect(calculatePensionPoints({ annualGross: 51_944, years: 1 }).pointsPerYear).toBe(
      1,
    )
  })

  it('rounds the points of a year to four decimals', () => {
    // 40,000 / 51,944 = 0.77006…
    expect(calculatePensionPoints({ annualGross: 40_000, years: 1 }).pointsPerYear).toBe(
      0.7701,
    )
  })

  it('counts income only up to the contribution ceiling (DRV example: 1.9521)', () => {
    expect(calculatePensionPoints({ annualGross: 101_400, years: 1 }).pointsPerYear).toBe(
      1.9521,
    )
    expect(calculatePensionPoints({ annualGross: 250_000, years: 1 }).pointsPerYear).toBe(
      1.9521,
    )
  })

  it('gives no points without income', () => {
    expect(calculatePensionPoints({ annualGross: 0, years: 30 })).toEqual({
      pointsPerYear: 0,
      totalPoints: 0,
      monthlyPension: 0,
    })
  })

  it('adds the points of all years and values them with the pension value', () => {
    expect(calculatePensionPoints({ annualGross: 51_944, years: 10 })).toEqual({
      pointsPerYear: 1,
      totalPoints: 10,
      monthlyPension: 425.2,
    })
    const ceilingIncome = calculatePensionPoints({ annualGross: 101_400, years: 10 })
    expect(ceilingIncome.totalPoints).toBe(19.521)
    // 19.521 × 42.52 = 830.03
    expect(ceilingIncome.monthlyPension).toBe(830.03)
  })
})
