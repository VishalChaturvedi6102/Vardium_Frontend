import { describe, expect, it } from 'vitest'
import { calculateEmployerCost } from '@/features/calculators/engine/employerCost'
import type { GrossToNetInput } from '@/features/calculators/engine/grossToNet'
import { calculateEmployeeSocialSecurity } from '@/features/calculators/engine/socialSecurity'

const baseInput: GrossToNetInput = {
  monthlyGross: 4000,
  taxClass: 1,
  childAllowanceCount: 0,
  childrenCount: 0,
  churchTaxRatePercent: 0,
  healthAdditionalRatePercent: 2.9,
  isSaxony: false,
}

const costFor = (override: Partial<GrossToNetInput>) =>
  calculateEmployerCost({ ...baseInput, ...override })

describe('employer cost', () => {
  it('adds the employer shares to the gross salary', () => {
    // 9.3 % pension, 1.3 % unemployment, 7.3 % + 1.45 % health, 1.8 % care of 4,000 €
    expect(costFor({})).toEqual({
      pension: 372,
      unemployment: 52,
      health: 350,
      care: 72,
      totalSocialSecurity: 846,
      totalEmployerCost: 4846,
    })
  })

  it('pays the lower Saxony care share', () => {
    expect(costFor({ isSaxony: true }).care).toBe(52)
  })

  it('charges no childless surcharge or child discount to the employer', () => {
    expect(costFor({ childrenCount: 3, age: 22 }).care).toBe(72)
  })

  it('caps the contributions at the ceilings', () => {
    const capped = costFor({ monthlyGross: 20_000 })
    expect(capped.pension).toBeCloseTo((101_400 / 12) * 0.093, 2)
    expect(capped.health).toBeCloseTo((69_750 / 12) * 0.0875, 2)
    expect(capped.totalEmployerCost).toBe(20_000 + capped.totalSocialSecurity)
  })

  it('matches the employee share where the law splits equally', () => {
    const employer = costFor({})
    const employee = calculateEmployeeSocialSecurity({
      monthlyGross: 4000,
      healthAdditionalRatePercent: 2.9,
      childrenCount: 1,
    })
    expect(employer.pension).toBe(employee.pension)
    expect(employer.unemployment).toBe(employee.unemployment)
    expect(employer.health).toBe(employee.health)
    expect(employer.care).toBe(employee.care)
  })

  it('pays no share for insurances the employee is exempt from', () => {
    expect(costFor({ isExemptFromPensionInsurance: true }).pension).toBe(0)
    expect(costFor({ isExemptFromUnemploymentInsurance: true }).unemployment).toBe(0)
  })

  it('pays only the subsidy for privately insured employees', () => {
    const subsidised = costFor({
      privateHealthInsurance: { monthlyPremium: 600, hasEmployerSubsidy: true },
    })
    expect([subsidised.health, subsidised.care]).toEqual([300, 0])

    const unsubsidised = costFor({
      privateHealthInsurance: { monthlyPremium: 600, hasEmployerSubsidy: false },
    })
    expect([unsubsidised.health, unsubsidised.care]).toEqual([0, 0])
  })

  it('charges social security on a non-cash benefit but does not add it to the cost', () => {
    const withBenefit = costFor({ monthlyNonCashBenefit: 500 })
    expect(withBenefit.pension).toBe(costFor({ monthlyGross: 4500 }).pension)
    expect(withBenefit.totalEmployerCost).toBe(4000 + withBenefit.totalSocialSecurity)
  })
})
