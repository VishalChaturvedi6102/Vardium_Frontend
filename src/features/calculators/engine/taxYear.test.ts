import { describe, expect, it } from 'vitest'
import { calculateCompanyPension } from '@/features/calculators/engine/companyPension'
import { calculateEmployerCost } from '@/features/calculators/engine/employerCost'
import {
  calculateGrossToNet,
  type GrossToNetInput,
} from '@/features/calculators/engine/grossToNet'
import { calculateNetToGross } from '@/features/calculators/engine/netToGross'
import { calculateEmployeeSocialSecurity } from '@/features/calculators/engine/socialSecurity'
import {
  DEFAULT_TAX_YEAR,
  getTaxYearParameters,
} from '@/features/calculators/parameters/taxYearParameters'

const baseInput: GrossToNetInput = {
  monthlyGross: 4000,
  taxClass: 1,
  childAllowanceCount: 0,
  childrenCount: 0,
  churchTaxRatePercent: 0,
  healthAdditionalRatePercent: 2.5,
  isSaxony: false,
  age: 30,
}

describe('tax year parameters', () => {
  it('default to 2026 when no year is given', () => {
    expect(DEFAULT_TAX_YEAR).toBe(2026)
    expect(getTaxYearParameters()).toBe(getTaxYearParameters(2026))
    expect(calculateGrossToNet(baseInput)).toEqual(
      calculateGrossToNet({ ...baseInput, taxYear: 2026 }),
    )
  })

  it('know each year they are for', () => {
    expect(getTaxYearParameters(2025).year).toBe(2025)
    expect(getTaxYearParameters(2026).year).toBe(2026)
  })

  it('use the provision allowance rules of their year', () => {
    expect(getTaxYearParameters(2025).provisionAllowance.method).toBe('minimumProvision')
    expect(getTaxYearParameters(2026).provisionAllowance.method).toBe(
      'withUnemploymentInsurance',
    )
  })
})

describe('gross to net in tax year 2025', () => {
  const input2025: GrossToNetInput = { ...baseInput, taxYear: 2025 }

  // Official BMF interface (PAP 2025): class I, 4,000 € a month, additional rate 2.5 %, childless
  it('matches the BMF wage tax', () => {
    expect(calculateGrossToNet(input2025).wageTax).toBe(535.58)
  })

  it('charges more wage tax than 2026 for the same salary (lower basic allowance)', () => {
    expect(calculateGrossToNet(input2025).wageTax).toBeGreaterThan(
      calculateGrossToNet({ ...baseInput, taxYear: 2026 }).wageTax,
    )
  })

  it('charges the contributions of 2025', () => {
    const result = calculateGrossToNet(input2025)
    expect(result.pension).toBe(372)
    expect(result.unemployment).toBe(52)
    expect(result.health).toBeCloseTo(342, 2)
    expect(result.care).toBe(96)
  })

  it('caps contributions at the 2025 ceilings', () => {
    const capped = calculateEmployeeSocialSecurity(
      { monthlyGross: 20_000, healthAdditionalRatePercent: 2.5, childrenCount: 0 },
      getTaxYearParameters(2025),
    )
    expect(capped.pension).toBeCloseTo((96_600 / 12) * 0.093, 2)
    expect(capped.unemployment).toBeCloseTo((96_600 / 12) * 0.013, 2)
    expect(capped.health).toBeCloseTo((66_150 / 12) * (0.073 + 0.0125), 2)
  })
})

describe('other calculations in tax year 2025', () => {
  it('works out the employer cost with the 2025 ceilings', () => {
    const cost = calculateEmployerCost({
      ...baseInput,
      monthlyGross: 20_000,
      taxYear: 2025,
    })
    expect(cost.pension).toBeCloseTo((96_600 / 12) * 0.093, 2)
    expect(cost.health).toBeCloseTo((66_150 / 12) * (0.073 + 0.0125), 2)
  })

  it('limits the company pension shares to those of the 2025 ceiling', () => {
    const conversion = { monthlyConversion: 1000, employerSubsidyPercent: 15 }
    // 4 % of the monthly ceiling is free of social security: 8,050 € in 2025, 8,450 € in 2026
    expect(
      calculateCompanyPension({ ...baseInput, ...conversion, taxYear: 2025 })
        .employerSubsidy,
    ).toBeCloseTo(0.04 * 8050 * 0.15, 2)
    expect(
      calculateCompanyPension({ ...baseInput, ...conversion, taxYear: 2026 })
        .employerSubsidy,
    ).toBeCloseTo(0.04 * 8450 * 0.15, 2)
  })

  it('finds the gross for a net salary', () => {
    const input: Omit<GrossToNetInput, 'monthlyGross'> = {
      taxClass: 1,
      childAllowanceCount: 0,
      childrenCount: 0,
      churchTaxRatePercent: 0,
      healthAdditionalRatePercent: 2.5,
      isSaxony: false,
      age: 30,
      taxYear: 2025,
    }
    const targetNet = calculateGrossToNet({ ...input, monthlyGross: 4000 }).monthlyNet

    const result = calculateNetToGross({ ...input, monthlyNet: targetNet })

    expect(result!.monthlyGross).toBeLessThanOrEqual(4000)
    expect(result!.monthlyNet - targetNet).toBeLessThan(0.02)
  })
})
