import { describe, expect, it } from 'vitest'
import {
  calculateTradeTax,
  calculateTradeTaxAddBack,
  type TradeTaxInput,
} from '@/features/calculators/engine/tradeTax'

const baseInput: TradeTaxInput = {
  profit: 100_000,
  debtInterest: 0,
  movableRents: 0,
  immovableRents: 0,
  licenseFees: 0,
  reductions: 0,
  assessmentRate: 400,
  taxableIncome: 90_000,
  otherIncome: 0,
  isJointAssessment: false,
}

describe('calculateTradeTaxAddBack', () => {
  it('is zero below the 200,000 euro allowance', () => {
    expect(calculateTradeTaxAddBack({ ...baseInput, debtInterest: 150_000 })).toBe(0)
  })

  it('adds a quarter of the amount above the allowance', () => {
    expect(calculateTradeTaxAddBack({ ...baseInput, debtInterest: 300_000 })).toBe(25_000)
  })

  it('weights rents and licences', () => {
    // 100,000 + 0.2 × 500,000 + 0.5 × 400,000 + 0.25 × 400,000 = 500,000 → (500,000 − 200,000) / 4
    expect(
      calculateTradeTaxAdd({
        debtInterest: 100_000,
        movableRents: 500_000,
        immovableRents: 400_000,
        licenseFees: 400_000,
      }),
    ).toBe(75_000)
  })
})

function calculateTradeTaxAdd(
  amounts: Pick<
    TradeTaxInput,
    'debtInterest' | 'movableRents' | 'immovableRents' | 'licenseFees'
  >,
): number {
  return calculateTradeTaxAddBack(amounts)
}

describe('calculateTradeTax', () => {
  it('applies allowance, 3.5 % measure rate and the municipal rate', () => {
    const result = calculateTradeTax(baseInput)
    // (100,000 − 24,500) × 3.5 % = 2,642.50; × 400 % = 10,570
    expect(result.measureAmount).toBe(2_642.5)
    expect(result.tradeTax).toBe(10_570)
  })

  it('credits four times the measure amount, so a 400 % rate costs nothing net', () => {
    const result = calculateTradeTax(baseInput)
    expect(result.incomeTaxCredit).toBe(10_570)
    expect(result.netBurden).toBe(0)
  })

  it('leaves the part above 400 % as net burden', () => {
    const result = calculateTradeTax({ ...baseInput, assessmentRate: 500 })
    expect(result.tradeTax).toBe(13_212.5)
    expect(result.incomeTaxCredit).toBe(10_570)
    expect(result.netBurden).toBe(2_642.5)
  })

  it('limits the credit by the income tax of the business share', () => {
    const result = calculateTradeTax({ ...baseInput, taxableIncome: 20_000 })
    // income tax on 20,000 is far below 10,570
    expect(result.incomeTaxCredit).toBeLessThan(2_000)
    expect(result.incomeTaxCredit).toBeGreaterThan(0)
  })

  it('reduces the credit when other income lowers the business share', () => {
    const only = calculateTradeTax({ ...baseInput, taxableIncome: 20_000 })
    const shared = calculateTradeTax({
      ...baseInput,
      taxableIncome: 20_000,
      otherIncome: 100_000,
    })
    expect(shared.incomeTaxCredit).toBeCloseTo(only.incomeTaxCredit / 2, 1)
  })

  it('owes nothing below the allowance and rounds income down to 100 euros', () => {
    expect(calculateTradeTax({ ...baseInput, profit: 24_000 }).tradeTax).toBe(0)
    expect(calculateTradeTax({ ...baseInput, profit: 100_099 }).tradeIncome).toBe(100_000)
  })

  it('includes the add-back in the trade income', () => {
    const result = calculateTradeTax({ ...baseInput, debtInterest: 300_000 })
    expect(result.addBack).toBe(25_000)
    expect(result.tradeIncome).toBe(125_000)
  })
})
