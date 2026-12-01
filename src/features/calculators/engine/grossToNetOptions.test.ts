import { describe, expect, it } from 'vitest'
import {
  calculateGrossToNet,
  type GrossToNetInput,
} from '@/features/calculators/engine/grossToNet'
import {
  calculateEmployeeSocialSecurity,
  calculateEmployerPrivateSubsidy,
} from '@/features/calculators/engine/socialSecurity'

const socialSecurityInput = {
  monthlyGross: 4000,
  healthAdditionalRatePercent: 2.9,
  childrenCount: 0,
}

const grossToNetInput: GrossToNetInput = {
  monthlyGross: 4000,
  taxClass: 1,
  childAllowanceCount: 0,
  childrenCount: 0,
  churchTaxRatePercent: 0,
  healthAdditionalRatePercent: 2.9,
  isSaxony: false,
}

describe('childless care surcharge by age', () => {
  // Employee care rate: 1.8 % (+ 0.6 % surcharge for childless insured from age 23)
  it('charges the surcharge from age 23', () => {
    expect(
      calculateEmployeeSocialSecurity({ ...socialSecurityInput, age: 23 }).care,
    ).toBe(96)
  })

  it('charges no surcharge below age 23', () => {
    expect(
      calculateEmployeeSocialSecurity({ ...socialSecurityInput, age: 22 }).care,
    ).toBe(72)
  })

  it('charges the surcharge when the age is unknown', () => {
    expect(calculateEmployeeSocialSecurity(socialSecurityInput).care).toBe(96)
  })

  it('never applies the surcharge to parents, whatever the age', () => {
    const parent = { ...socialSecurityInput, childrenCount: 1 }
    expect(calculateEmployeeSocialSecurity({ ...parent, age: 22 }).care).toBe(72)
    expect(calculateEmployeeSocialSecurity({ ...parent, age: 40 }).care).toBe(72)
  })
})

describe('pension and unemployment exemption', () => {
  it('drops only the exempted contribution', () => {
    const regular = calculateEmployeeSocialSecurity(socialSecurityInput)
    const noPension = calculateEmployeeSocialSecurity({
      ...socialSecurityInput,
      isExemptFromPensionInsurance: true,
    })
    const noUnemployment = calculateEmployeeSocialSecurity({
      ...socialSecurityInput,
      isExemptFromUnemploymentInsurance: true,
    })

    expect(noPension).toEqual({ ...regular, pension: 0, total: regular.total - 372 })
    expect(noUnemployment).toEqual({
      ...regular,
      unemployment: 0,
      total: regular.total - 52,
    })
  })
})

describe('private health insurance', () => {
  it('charges the premium minus the employer subsidy and no separate care contribution', () => {
    const { health, care } = calculateEmployeeSocialSecurity({
      ...socialSecurityInput,
      privateHealthInsurance: { monthlyPremium: 600, monthlyEmployerSubsidy: 250 },
    })
    expect(health).toBe(350)
    expect(care).toBe(0)
  })

  it('subsidises half of the premium', () => {
    expect(calculateEmployerPrivateSubsidy(600, 2.9)).toBe(300)
  })

  // Cap: employer share of the maximum statutory contribution, 5,812.50 € × (7.3 % + 0.725 % + 1.8 %)
  it('caps the subsidy at the employer share of the maximum statutory contribution', () => {
    expect(calculateEmployerPrivateSubsidy(2000, 2.9)).toBeCloseTo(613.22, 2)
  })

  it('has no health, care, pension or unemployment base contributions besides the premium', () => {
    const result = calculateGrossToNet({
      ...grossToNetInput,
      privateHealthInsurance: { monthlyPremium: 600, hasEmployerSubsidy: true },
      isExemptFromPensionInsurance: true,
      isExemptFromUnemploymentInsurance: true,
    })
    expect(result.health).toBe(300)
    expect([result.care, result.pension, result.unemployment]).toEqual([0, 0, 0])
  })

  it('charges the full premium without an employer subsidy', () => {
    const result = calculateGrossToNet({
      ...grossToNetInput,
      privateHealthInsurance: { monthlyPremium: 600, hasEmployerSubsidy: false },
    })
    expect(result.health).toBe(600)
  })
})

describe('tax card allowance (Freibetrag)', () => {
  const grossAtTopRate = { ...grossToNetInput, monthlyGross: 9000 }

  it('is neutral at zero', () => {
    expect(calculateGrossToNet({ ...grossAtTopRate, annualTaxAllowance: 0 })).toEqual(
      calculateGrossToNet(grossAtTopRate),
    )
  })

  // A 1,200 € yearly allowance at the 42 % marginal rate saves about 504 € a year
  it('lowers the wage tax by the marginal tax rate', () => {
    const without = calculateGrossToNet({ ...grossAtTopRate, annualTaxAllowance: 0 })
    const withAllowance = calculateGrossToNet({
      ...grossAtTopRate,
      annualTaxAllowance: 1200,
    })
    expect(without.wageTax - withAllowance.wageTax).toBeCloseTo((1200 * 0.42) / 12, 0)
  })

  it('does not change the social security contributions', () => {
    const withAllowance = calculateGrossToNet({
      ...grossToNetInput,
      annualTaxAllowance: 3000,
    })
    const without = calculateGrossToNet(grossToNetInput)
    expect(withAllowance.pension).toBe(without.pension)
    expect(withAllowance.health).toBe(without.health)
  })
})

describe('non-cash benefit', () => {
  const benefit = 500

  it('is taxed and charged social security like paid-out salary', () => {
    const withBenefit = calculateGrossToNet({
      ...grossToNetInput,
      monthlyNonCashBenefit: benefit,
    })
    const asSalary = calculateGrossToNet({
      ...grossToNetInput,
      monthlyGross: 4000 + benefit,
    })

    expect(withBenefit.totalDeductions).toBe(asSalary.totalDeductions)
  })

  it('is deducted from what is paid out', () => {
    const withBenefit = calculateGrossToNet({
      ...grossToNetInput,
      monthlyNonCashBenefit: benefit,
    })
    const without = calculateGrossToNet(grossToNetInput)

    expect(withBenefit.monthlyGross).toBe(4000)
    expect(withBenefit.monthlyNet).toBeCloseTo(4000 - withBenefit.totalDeductions, 2)
    expect(withBenefit.monthlyNet).toBeLessThan(without.monthlyNet)
  })
})
