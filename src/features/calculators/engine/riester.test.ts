import { describe, expect, it } from 'vitest'
import {
  calculateRiester,
  type RiesterInput,
} from '@/features/calculators/engine/riester'

const single: RiesterInput = {
  annualGross: 30_000,
  childrenBorn2007OrEarlier: 0,
  childrenBorn2008OrLater: 0,
}

const riesterFor = (override: Partial<RiesterInput>) =>
  calculateRiester({ ...single, ...override })

// Basic allowance 175 €, child allowance 185 € (born ≤ 2007) / 300 € (born ≥ 2008),
// own contribution 4 % of the income minus allowances, at least 60 €, total at most 2,100 €
describe('Riester allowances and own contribution', () => {
  it('needs 4 % of the income including the basic allowance', () => {
    expect(riesterFor({})).toMatchObject({
      allowances: 175,
      ownContribution: 1025,
      totalContribution: 1200,
    })
  })

  it('adds the child allowances by birth year and lowers the own contribution', () => {
    // 175 + 185 + 300 = 660
    const result = riesterFor({
      childrenBorn2007OrEarlier: 1,
      childrenBorn2008OrLater: 1,
    })
    expect(result.allowances).toBe(660)
    expect(result.ownContribution).toBe(540)
    expect(result.totalContribution).toBe(1200)
  })

  it('caps the total at 2,100 € for high incomes', () => {
    expect(riesterFor({ annualGross: 100_000 })).toMatchObject({
      ownContribution: 1925,
      totalContribution: 2100,
    })
  })

  it('asks for at least 60 € even if the allowances cover the 4 %', () => {
    // 4 % of 30,000 = 1,200 < 175 + 5 × 300
    expect(riesterFor({ childrenBorn2008OrLater: 5 }).ownContribution).toBe(60)
    expect(riesterFor({ annualGross: 0 })).toMatchObject({
      ownContribution: 60,
      totalContribution: 235,
    })
  })
})

describe('Riester tax advantage', () => {
  it('is worth the marginal tax rate on the whole contribution for high incomes', () => {
    // 100,000 € is taxed at 42 %: 2,100 × 42 % = 882 €, of which 175 € are the allowance
    const { additionalTaxBenefit, netCost } = riesterFor({ annualGross: 100_000 })
    expect(additionalTaxBenefit).toBeCloseTo(882 - 175, 0)
    expect(netCost).toBeCloseTo(1925 - (882 - 175), 0)
  })

  it('adds nothing when the allowances are worth more than the tax saving', () => {
    const result = riesterFor({ annualGross: 15_000 })
    expect(result.additionalTaxBenefit).toBe(0)
    expect(result.netCost).toBe(result.ownContribution)
  })

  it('rises with the income', () => {
    const benefits = [20_000, 40_000, 60_000, 100_000].map(
      (annualGross) => riesterFor({ annualGross }).additionalTaxBenefit,
    )
    expect(benefits).toEqual([...benefits].sort((first, second) => first - second))
  })
})
