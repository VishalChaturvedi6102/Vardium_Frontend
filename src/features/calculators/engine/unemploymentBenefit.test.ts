import { describe, expect, it } from 'vitest'
import { calculateBenefitNetPay } from '@/features/calculators/engine/benefitNetPay'
import {
  calculateUnemploymentBenefit,
  getUnemploymentBenefitMonths,
  type UnemploymentBenefitInput,
} from '@/features/calculators/engine/unemploymentBenefit'

const baseInput: UnemploymentBenefitInput = {
  monthlyGross: 3000,
  taxClass: 1,
  hasChild: false,
  age: 30,
  insuredMonths: 24,
}

const benefitFor = (override: Partial<UnemploymentBenefitInput>) =>
  calculateUnemploymentBenefit({ ...baseInput, ...override })

// § 147 SGB III
describe('unemployment benefit duration', () => {
  it.each([
    [11, 30, 0],
    [12, 30, 6],
    [15, 30, 6],
    [16, 30, 8],
    [20, 30, 10],
    [24, 30, 12],
    [60, 30, 12],
    [30, 49, 12],
    [30, 50, 15],
    [36, 54, 15],
    [36, 55, 18],
    [47, 57, 18],
    [48, 58, 24],
    [48, 57, 18],
    [24, 60, 12],
  ])('%i insured months at age %i give %i months', (insuredMonths, age, months) => {
    expect(getUnemploymentBenefitMonths(insuredMonths, age)).toBe(months)
  })
})

describe('unemployment benefit amount', () => {
  it('pays 60 % of the net pay of the daily assessment pay', () => {
    // 3,000 € a month = 98.63 € a day on 365 days = 2,958.90 € per 30 days
    const result = benefitFor({})
    expect(result.netPay).toBe(calculateBenefitNetPay(2958.9041, 1))
    expect(result.monthlyAmount).toBeCloseTo(result.netPay * 0.6, 0)
    // Published examples for 3,000 € gross, class I, range from 1,150 to 1,250 €
    expect(result.monthlyAmount).toBeGreaterThan(1200)
    expect(result.monthlyAmount).toBeLessThan(1260)
  })

  it('counts a month with 30 days', () => {
    const result = benefitFor({})
    expect(result.monthlyAmount).toBeCloseTo(result.dailyAmount * 30, 6)
  })

  it('pays 67 % with a child', () => {
    const withoutChild = benefitFor({})
    const withChild = benefitFor({ hasChild: true })
    expect(withChild.monthlyAmount / withoutChild.monthlyAmount).toBeCloseTo(
      0.67 / 0.6,
      2,
    )
  })

  it('pays more in tax class III than in class I', () => {
    expect(benefitFor({ taxClass: 3 }).monthlyAmount).toBeGreaterThan(
      benefitFor({}).monthlyAmount,
    )
  })

  it('is limited by the pension ceiling', () => {
    expect(benefitFor({ monthlyGross: 12_000 }).monthlyAmount).toBe(
      benefitFor({ monthlyGross: 20_000 }).monthlyAmount,
    )
    expect(benefitFor({ monthlyGross: 12_000 }).monthlyAmount).toBeGreaterThan(
      benefitFor({ monthlyGross: 7000 }).monthlyAmount,
    )
  })

  it('adds up the benefit over the whole duration', () => {
    const result = benefitFor({ insuredMonths: 16 })
    expect(result.durationMonths).toBe(8)
    expect(result.totalAmount).toBeCloseTo(result.monthlyAmount * 8, 6)
  })

  it('gives no claim below 12 insured months', () => {
    const result = benefitFor({ insuredMonths: 11 })
    expect(result.isEntitled).toBe(false)
    expect(result.durationMonths).toBe(0)
    expect(result.totalAmount).toBe(0)
  })
})
