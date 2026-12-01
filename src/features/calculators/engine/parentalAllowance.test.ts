import { describe, expect, it } from 'vitest'
import {
  calculateParentalAllowance,
  calculateParentalAllowanceNetIncome,
  calculateReplacementRate,
  qualifiesForSiblingBonus,
  type ParentalAllowanceInput,
} from '@/features/calculators/engine/parentalAllowance'

// § 2 Abs. 2 BEEG
describe('replacement rate', () => {
  it.each([
    [100, 1],
    [340, 1],
    [341, 0.999],
    [996, 0.672],
    [999, 0.67],
    [1000, 0.67],
    [1200, 0.67],
    [1201, 0.67],
    [1202, 0.669],
    [1210, 0.665],
    [1230, 0.655],
    [1240, 0.65],
    [1500, 0.65],
    [2770, 0.65],
  ])('is %d € → %d', (netIncome, rate) => {
    expect(calculateReplacementRate(netIncome)).toBeCloseTo(rate, 6)
  })
})

const baseInput: ParentalAllowanceInput = {
  monthlyGross: 3000,
  taxClass: 1,
  hasChurchTax: false,
  siblingsUnder3: 0,
  siblingsUnder6: 0,
  additionalBornChildren: 0,
}

const resultFor = (override: Partial<ParentalAllowanceInput>) =>
  calculateParentalAllowance({ ...baseInput, ...override })

describe('net income for the parental allowance', () => {
  it('deducts lump sum, wage tax and 21 % flat social contributions', () => {
    // 3,000 € − 102.50 € lump sum = 2,897.50 €; wage tax 298.00 € (BMF); 21 % of 2,897.50 = 608.48 €
    expect(calculateParentalAllowanceNetIncome(3000, 1, false)).toBeCloseTo(
      2897.5 - 298 - 608.475,
      1,
    )
  })

  it('deducts 8 % church tax on the wage tax', () => {
    const difference =
      calculateParentalAllowanceNetIncome(3000, 1, false) -
      calculateParentalAllowanceNetIncome(3000, 1, true)
    expect(difference).toBeCloseTo(298 * 0.08, 1)
  })
})

describe('parental allowance amount', () => {
  it('pays the replacement rate of the net income', () => {
    const result = resultFor({})
    expect(result.replacementRate).toBe(0.65)
    expect(result.monthlyAmount).toBeCloseTo(result.netIncome * 0.65, 1)
    expect(result.plusAmount).toBeCloseTo(result.monthlyAmount / 2, 2)
  })

  it('pays the minimum of 300 € without income', () => {
    expect(resultFor({ monthlyGross: 0 })).toMatchObject({
      monthlyAmount: 300,
      plusAmount: 150,
    })
  })

  it('caps the amount at 1,800 €', () => {
    expect(resultFor({ monthlyGross: 6000 }).monthlyAmount).toBe(1800)
    expect(resultFor({ monthlyGross: 20_000 }).monthlyAmount).toBe(1800)
  })

  it('adds the sibling bonus of 10 %, at least 75 €', () => {
    const basic = resultFor({}).monthlyAmount
    const withBonus = resultFor({ siblingsUnder3: 1 })
    expect(withBonus.siblingBonus).toBeCloseTo(basic * 0.1, 1)
    expect(withBonus.monthlyAmount).toBeCloseTo(basic * 1.1, 1)

    // 300 € minimum amount: 10 % would be only 30 €
    expect(resultFor({ monthlyGross: 0, siblingsUnder3: 1 }).siblingBonus).toBe(75)
  })

  it('adds 300 € for every further child of a multiple birth', () => {
    const basic = resultFor({}).monthlyAmount
    expect(resultFor({ additionalBornChildren: 1 }).monthlyAmount).toBeCloseTo(
      basic + 300,
      2,
    )
    expect(resultFor({ additionalBornChildren: 2 }).multipleBirthSurcharge).toBe(600)
  })

  it('pays a higher rate at a low income', () => {
    expect(resultFor({ monthlyGross: 1000 }).replacementRate).toBeGreaterThan(0.67)
  })
})

describe('sibling bonus conditions', () => {
  it('needs a sibling under 3 or two siblings under 6', () => {
    expect(qualifiesForSiblingBonus(0, 0)).toBe(false)
    expect(qualifiesForSiblingBonus(0, 1)).toBe(false)
    expect(qualifiesForSiblingBonus(1, 1)).toBe(true)
    expect(qualifiesForSiblingBonus(0, 2)).toBe(true)
  })
})
