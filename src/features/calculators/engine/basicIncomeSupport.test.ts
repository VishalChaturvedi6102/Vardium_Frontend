import { describe, expect, it } from 'vitest'
import {
  calculateBasicIncomeSupport,
  calculateEarnedIncomeAllowance,
  type BasicIncomeSupportInput,
} from '@/features/calculators/engine/basicIncomeSupport'

const baseInput: BasicIncomeSupportInput = {
  householdType: 'single',
  age: 35,
  childrenUnder6: 0,
  children6to13: 0,
  children14to17: 0,
  childrenUnder7: 0,
  childrenUnder16: 0,
  isPregnant: false,
  housingCosts: 450,
  monthlyGrossEarnings: 0,
  monthlyNetEarnings: 0,
  otherIncome: 0,
  assets: 0,
}

const resultFor = (override: Partial<BasicIncomeSupportInput>) =>
  calculateBasicIncomeSupport({ ...baseInput, ...override })

// Regelbedarfe 2026: 563 / 506 per partner / 471 (14–17) / 390 (6–13) / 357 (0–5)
describe('basic income support need', () => {
  it('adds the standard rate and the housing costs for a single person', () => {
    expect(resultFor({})).toMatchObject({
      regelbedarf: 563,
      additionalNeeds: 0,
      totalNeed: 1013,
      monthlyBenefit: 1013,
    })
  })

  it('pays 506 € per partner for a couple', () => {
    expect(resultFor({ householdType: 'couple', partnerAge: 33 }).regelbedarf).toBe(1012)
  })

  it('adds the children by age group', () => {
    const result = resultFor({ childrenUnder6: 1, children6to13: 1, children14to17: 1 })
    expect(result.regelbedarf).toBe(563 + 357 + 390 + 471)
  })

  it('adds 17 % of the standard rate for pregnancy', () => {
    expect(resultFor({ isPregnant: true }).additionalNeeds).toBe(95.71)
    expect(
      resultFor({ householdType: 'couple', partnerAge: 30, isPregnant: true })
        .additionalNeeds,
    ).toBe(86.02)
  })
})

describe('single parent additional need (§ 21 Abs. 3 SGB II)', () => {
  const singleParent = { householdType: 'singleParent' as const }

  it('pays 36 % for one child under 7', () => {
    const result = resultFor({
      ...singleParent,
      childrenUnder6: 1,
      childrenUnder7: 1,
      childrenUnder16: 1,
    })
    expect(result.additionalNeeds).toBe(202.68)
  })

  it('pays 36 % for two or three children under 16', () => {
    expect(
      resultFor({ ...singleParent, children6to13: 2, childrenUnder16: 2 })
        .additionalNeeds,
    ).toBe(202.68)
    expect(
      resultFor({ ...singleParent, children6to13: 3, childrenUnder16: 3 })
        .additionalNeeds,
    ).toBe(202.68)
  })

  it('pays 12 % per child otherwise, at most 60 %', () => {
    expect(
      resultFor({ ...singleParent, children6to13: 1, childrenUnder16: 1 })
        .additionalNeeds,
    ).toBe(67.56)
    expect(
      resultFor({ ...singleParent, children6to13: 4, childrenUnder16: 4 })
        .additionalNeeds,
    ).toBe(270.24)
    for (const children of [5, 6]) {
      expect(
        resultFor({ ...singleParent, children6to13: children, childrenUnder16: children })
          .additionalNeeds,
      ).toBe(337.8)
    }
  })

  it('is not paid to other households', () => {
    expect(resultFor({ children6to13: 1, childrenUnder16: 1 }).additionalNeeds).toBe(0)
  })
})

// § 11b: 100 € + 20 % (100–520 €) + 30 % (520–1,000 €) + 10 % (1,000–1,200 €, with a child 1,500 €)
describe('earned income allowance', () => {
  it.each([
    [0, false, 0],
    [100, false, 100],
    [400, false, 160],
    [520, false, 184],
    [1000, false, 328],
    [1200, false, 348],
    [1500, false, 348],
    [1500, true, 378],
    [3000, true, 378],
  ])('gross %i € (child %s) → %i €', (gross, hasChildren, allowance) => {
    expect(calculateEarnedIncomeAllowance(gross, hasChildren)).toBeCloseTo(allowance, 6)
  })
})

describe('basic income support income and assets', () => {
  it('counts net earnings above the allowance plus other income', () => {
    // net 800 − allowance 328 (gross 1,000) = 472, plus 100 € other income
    const result = resultFor({
      monthlyGrossEarnings: 1000,
      monthlyNetEarnings: 800,
      otherIncome: 100,
    })
    expect(result.countedIncome).toBe(572)
    expect(result.monthlyBenefit).toBe(1013 - 572)
  })

  it('never pays a negative benefit', () => {
    expect(resultFor({ otherIncome: 5000 }).monthlyBenefit).toBe(0)
  })

  it('reports assets above the allowance by age', () => {
    expect(resultFor({ assets: 10_000 })).toMatchObject({
      excessAssets: 0,
      assetAllowance: 10_000,
    })
    expect(resultFor({ assets: 10_001 }).excessAssets).toBe(1)
    expect(resultFor({ age: 25, assets: 6000 }).excessAssets).toBe(1000)
  })

  it('protects the partner and the children as well', () => {
    const result = resultFor({
      householdType: 'couple',
      age: 45,
      partnerAge: 28,
      children6to13: 2,
      assets: 27_500,
    })
    // 12,500 + 5,000 + 2 × 5,000
    expect(result.assetAllowance).toBe(27_500)
    expect(result.excessAssets).toBe(0)
  })
})
