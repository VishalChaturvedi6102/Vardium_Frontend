import { describe, expect, it } from 'vitest'
import {
  calculateCommuterAllowance,
  type CommuterAllowanceInput,
} from '@/features/calculators/engine/commuterAllowance'

const baseInput: CommuterAllowanceInput = {
  taxYear: 2026,
  oneWayKm: 20,
  workingDays: 220,
  usesOwnCar: true,
  otherWorkExpenses: 0,
  annualGross: 100_000,
  taxClass: 1,
}

const resultFor = (override: Partial<CommuterAllowanceInput>) =>
  calculateCommuterAllowance({ ...baseInput, ...override })

describe('commuter allowance rates', () => {
  it('pays 0.38 € per km from the first km in 2026', () => {
    // 20 km × 0.38 = 7.60 € a day × 220 days
    expect(resultFor({})).toMatchObject({ dailyAllowance: 7.6, allowance: 1672 })
  })

  it('pays 0.30 € for the first 20 km and 0.38 € beyond in 2025', () => {
    expect(resultFor({ taxYear: 2025 }).allowance).toBe(6 * 220)
    // 20 × 0.30 + 30 × 0.38 = 17.40 € a day
    expect(resultFor({ taxYear: 2025, oneWayKm: 50 })).toMatchObject({
      dailyAllowance: 17.4,
      allowance: 3828,
    })
  })

  it('limits the allowance to 4,500 € unless the own car is used', () => {
    // 60 km × 0.38 × 220 = 5,016 €
    expect(resultFor({ oneWayKm: 60, usesOwnCar: true }).allowance).toBeCloseTo(5016, 6)
    expect(resultFor({ oneWayKm: 60, usesOwnCar: false }).allowance).toBe(4500)
    expect(resultFor({ oneWayKm: 50, usesOwnCar: false }).allowance).toBeCloseTo(4180, 6)
  })
})

describe('commuter allowance tax saving', () => {
  it('deducts only what exceeds the employee lump sum of 1,230 €', () => {
    expect(resultFor({}).additionalDeduction).toBeCloseTo(1672 - 1230, 6)
  })

  it('counts the other work-related expenses before the lump sum', () => {
    // 1,000 € of other expenses are below the lump sum, so the commute fills it first
    expect(resultFor({ otherWorkExpenses: 1000 }).additionalDeduction).toBeCloseTo(
      1000 + 1672 - 1230,
      6,
    )
    // above the lump sum the whole allowance counts
    expect(resultFor({ otherWorkExpenses: 2000 }).additionalDeduction).toBeCloseTo(
      1672,
      6,
    )
  })

  it('saves nothing when all expenses stay below the lump sum', () => {
    const result = resultFor({ oneWayKm: 5 })
    expect(result.additionalDeduction).toBe(0)
    expect(result.taxSaving).toBe(0)
  })

  it('saves about the marginal tax rate on the additional deduction', () => {
    // 100,000 € gross is taxed at 42 %: (1,672 − 1,230) × 42 % = 185.6 €
    expect(resultFor({}).taxSaving).toBeCloseTo(0.42 * 442, 0)
  })

  it('saves less at a lower income', () => {
    const lower = resultFor({ annualGross: 40_000 }).taxSaving
    expect(lower).toBeGreaterThan(0)
    expect(lower).toBeLessThan(resultFor({}).taxSaving)
  })

  it('uses the tax rules of the chosen year', () => {
    const in2025 = resultFor({ taxYear: 2025, oneWayKm: 30 })
    const in2026 = resultFor({ taxYear: 2026, oneWayKm: 30 })
    expect(in2026.allowance).toBeGreaterThan(in2025.allowance)
  })
})
