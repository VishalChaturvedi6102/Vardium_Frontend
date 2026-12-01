import { describe, expect, it } from 'vitest'
import {
  calculateSurvivorPension,
  type SurvivorPensionInput,
} from '@/features/calculators/engine/survivorPension'

const baseInput: SurvivorPensionInput = {
  deceasedMonthlyPension: 1500,
  pensionType: 'large',
  isOldLaw: false,
  ownNetIncome: 0,
  orphanChildren: 0,
}

const resultFor = (override: Partial<SurvivorPensionInput>) =>
  calculateSurvivorPension({ ...baseInput, ...override })

// Pension value 42.52 €: allowance 26.4 × 42.52 = 1,122.53 €, +5.6 × 42.52 = 238.11 € per orphan
describe('survivor pension rates', () => {
  it('pays 55 % as large pension', () => {
    expect(resultFor({})).toMatchObject({ grossPension: 825, monthlyPension: 825 })
  })

  it('pays 60 % as large pension under the old law', () => {
    expect(resultFor({ isOldLaw: true }).monthlyPension).toBe(900)
  })

  it('pays 25 % as small pension', () => {
    expect(resultFor({ pensionType: 'small' }).monthlyPension).toBe(375)
    expect(resultFor({ pensionType: 'small', isOldLaw: true }).monthlyPension).toBe(375)
  })

  it('pays the full pension of the deceased for the first three months', () => {
    expect(resultFor({ ownNetIncome: 4000 }).firstThreeMonthsPension).toBe(1500)
  })
})

describe('survivor pension income offset', () => {
  it('offsets nothing below the allowance', () => {
    expect(resultFor({ ownNetIncome: 1122 })).toMatchObject({
      offsetAmount: 0,
      monthlyPension: 825,
      incomeAllowance: 1122.53,
    })
  })

  it('offsets 40 % of the income above the allowance', () => {
    // (1,500 − 1,122.528) × 40 % = 150.99 €
    const result = resultFor({ ownNetIncome: 1500 })
    expect(result.offsetAmount).toBe(150.99)
    expect(result.monthlyPension).toBe(674.01)
  })

  it('raises the allowance by 5.6 pension values per orphan', () => {
    // allowance 1,360.64 €; (1,500 − 1,360.64) × 40 % = 55.74 €
    const result = resultFor({ ownNetIncome: 1500, orphanChildren: 1 })
    expect(result.incomeAllowance).toBe(1360.64)
    expect(result.offsetAmount).toBe(55.74)
    expect(result.monthlyPension).toBe(769.26)
  })

  it('offsets at most the whole pension', () => {
    expect(resultFor({ ownNetIncome: 4000 })).toMatchObject({
      offsetAmount: 825,
      monthlyPension: 0,
    })
  })

  it('applies the same offset to the small pension', () => {
    expect(resultFor({ pensionType: 'small', ownNetIncome: 1500 }).monthlyPension).toBe(
      224.01,
    )
  })
})
