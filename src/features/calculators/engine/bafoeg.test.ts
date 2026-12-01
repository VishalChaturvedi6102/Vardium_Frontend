import { describe, expect, it } from 'vitest'
import {
  calculateBafoeg,
  calculateBafoegNeed,
  calculateParentsMonthlyIncome,
  type BafoegInput,
} from '@/features/calculators/engine/bafoeg'

const baseInput: BafoegInput = {
  studentAge: 22,
  livesWithParents: false,
  insurance: 'student',
  childrenUnder14: 0,
  parentsMarried: true,
  parentsAnnualIncome: 0,
  otherChildrenOfParents: 0,
  ownMonthlyGross: 0,
  assets: 0,
}

const resultFor = (override: Partial<BafoegInput>) =>
  calculateBafoeg({ ...baseInput, ...override })

// § 13 + § 13a: 475 basic need + housing (380 own home, 59 with parents) + insurance supplements
describe('BAföG need', () => {
  it.each([
    [false, 'student', 992],
    [true, 'student', 671],
    [false, 'voluntary', 1088],
    [true, 'voluntary', 767],
    [false, 'family', 855],
    [false, 'private', 992],
  ] as const)(
    'living with parents %s, insurance %s → %i €',
    (livesWithParents, insurance, need) => {
      expect(calculateBafoegNeed(livesWithParents, insurance)).toBe(need)
    },
  )
})

describe('parents income', () => {
  it('deducts the 22.3 % lump sum and tax', () => {
    // 20,000 − 4,460 lump sum − 532 tax on 15,504 taxable = 15,008 a year
    expect(calculateParentsMonthlyIncome(20_000, false)).toBeCloseTo(15_008 / 12, 2)
  })

  it('splits the tax for married parents and caps the lump sum per parent', () => {
    // 60,000 − 13,380 − 2 × 2,399 (tariff on 23,274) = 41,822 a year
    expect(calculateParentsMonthlyIncome(60_000, true)).toBeCloseTo(41_822 / 12, 1)
    // 22.3 % of 400,000 would be 89,200 €, but at most 2 × 17,200 € count
    const capped = calculateParentsMonthlyIncome(400_000, true)
    expect(capped).toBeLessThan(400_000 / 12 - 34_400 / 12)
  })
})

describe('BAföG amount', () => {
  it('pays the full need when the parents earn little', () => {
    expect(resultFor({}).monthlyAmount).toBe(992)
    expect(
      resultFor({ parentsMarried: false, parentsAnnualIncome: 20_000 }).monthlyAmount,
    ).toBe(992)
  })

  it('offsets 50 % of the parents income above the allowance', () => {
    // (3,485.17 − 2,540) × 50 % = 472.58 €
    const result = resultFor({ parentsAnnualIncome: 60_000 })
    expect(result.parentsOffset).toBeCloseTo(472.58, 0)
    expect(result.monthlyAmount).toBeCloseTo(992 - 472.58, 0)
  })

  it('raises the allowance by 770 € and lowers the offset by 5 points per other child', () => {
    // (3,485.17 − 3,310) × 45 % = 78.83 €
    const result = resultFor({ parentsAnnualIncome: 60_000, otherChildrenOfParents: 1 })
    expect(result.parentsOffset).toBeCloseTo(78.83, 0)
  })

  it('pays less the more the parents earn, never below zero', () => {
    const amounts = [40_000, 60_000, 90_000, 140_000, 400_000].map(
      (parentsAnnualIncome) => resultFor({ parentsAnnualIncome }).monthlyAmount,
    )
    expect(amounts).toEqual([...amounts].sort((first, second) => second - first))
    expect(amounts.at(-1)).toBe(0)
  })

  it('does not reduce the support up to 603 € own gross income', () => {
    expect(resultFor({ ownMonthlyGross: 603 }).monthlyAmount).toBe(992)
    // 100 € above the limit, less the 22.3 % lump sum: 77.70 €
    expect(resultFor({ ownMonthlyGross: 703 }).ownIncomeOffset).toBe(77.7)
    expect(resultFor({ ownMonthlyGross: 703 }).monthlyAmount).toBe(914.3)
  })

  it('counts assets above 15,000 € (45,000 € from age 30) spread over 12 months', () => {
    expect(resultFor({ assets: 15_000 }).monthlyAmount).toBe(992)
    // (18,000 − 15,000) / 12 = 250 €
    expect(resultFor({ assets: 18_000 }).monthlyAmount).toBe(742)
    expect(resultFor({ assets: 18_000, studentAge: 30 }).monthlyAmount).toBe(992)
    expect(resultFor({ assets: 100_000 }).monthlyAmount).toBe(0)
  })
})

describe('BAföG grant and loan', () => {
  it('pays half of the support as an interest-free loan', () => {
    expect(resultFor({})).toMatchObject({ grant: 496, loan: 496, monthlyAmount: 992 })
  })

  it('adds 160 € per child under 14 as a grant only', () => {
    const result = resultFor({ childrenUnder14: 2 })
    expect(result.childcareSupplement).toBe(320)
    expect(result.monthlyAmount).toBe(1312)
    expect(result.loan).toBe(496)
    expect(result.grant).toBe(816)
  })
})
