import { describe, expect, it } from 'vitest'
import { calculateGrossToNet } from '@/features/calculators/engine/grossToNet'
import {
  defaultEmployeeValues,
  formatAmountWithPeriod,
  toGrossToNetInput,
} from '@/features/calculators/lib/employeeInputs'
import type { GrossToNetFormValues } from '@/features/calculators/schemas/taxCalculatorSchemas'

const withValues = (override: Partial<GrossToNetFormValues>): GrossToNetFormValues => ({
  ...defaultEmployeeValues,
  ...override,
})

const netFor = (override: Partial<GrossToNetFormValues>) =>
  calculateGrossToNet(toGrossToNetInput(withValues(override)))

describe('default employee form values', () => {
  // Pinned in regression.test.ts: class I, 4,000 € a month, statutory insurance
  it('reproduce the results the calculator gave before the new inputs', () => {
    const result = netFor({})
    expect(result.wageTax).toBe(524.5)
    expect(result.pension).toBe(372)
    expect(result.unemployment).toBe(52)
    expect(result.health).toBe(350)
    expect(result.care).toBe(96)
    expect(result.monthlyNet).toBeCloseTo(2605.5, 2)
  })
})

describe('toGrossToNetInput', () => {
  it('converts an annual gross into the monthly amount', () => {
    expect(
      toGrossToNetInput(withValues({ period: 'year', grossAmount: 48_000 })),
    ).toMatchObject({ monthlyGross: 4000 })
    expect(
      toGrossToNetInput(withValues({ period: 'month', grossAmount: 4000 })),
    ).toMatchObject({ monthlyGross: 4000 })
  })

  it('derives the church tax rate from the federal state', () => {
    const rateFor = (federalState: GrossToNetFormValues['federalState']) =>
      toGrossToNetInput(withValues({ hasChurchTax: true, federalState }))
        .churchTaxRatePercent

    expect(rateFor('bayern')).toBe(8)
    expect(rateFor('badenWuerttemberg')).toBe(8)
    expect(rateFor('hamburg')).toBe(9)
    expect(rateFor('nordrheinWestfalen')).toBe(9)
  })

  it('charges no church tax when the employee is not subject to it', () => {
    expect(
      toGrossToNetInput(withValues({ hasChurchTax: false, federalState: 'bayern' }))
        .churchTaxRatePercent,
    ).toBe(0)
  })

  it('applies the Saxony care regime only for Saxony', () => {
    expect(toGrossToNetInput(withValues({ federalState: 'sachsen' })).isSaxony).toBe(true)
    expect(
      toGrossToNetInput(withValues({ federalState: 'sachsenAnhalt' })).isSaxony,
    ).toBe(false)
  })

  it('passes private insurance only when the employee is privately insured', () => {
    const privateInput = toGrossToNetInput(
      withValues({
        healthInsuranceType: 'private',
        privateMonthlyPremium: 600,
        hasEmployerSubsidy: false,
      }),
    )
    expect(privateInput.privateHealthInsurance).toEqual({
      monthlyPremium: 600,
      hasEmployerSubsidy: false,
    })
    for (const healthInsuranceType of ['statutory', 'voluntary'] as const) {
      expect(
        toGrossToNetInput(withValues({ healthInsuranceType })).privateHealthInsurance,
      ).toBeUndefined()
    }
  })

  it('turns the insured checkboxes into exemption flags', () => {
    const input = toGrossToNetInput(
      withValues({ isPensionInsured: false, isUnemploymentInsured: true }),
    )
    expect(input.isExemptFromPensionInsurance).toBe(true)
    expect(input.isExemptFromUnemploymentInsurance).toBe(false)
  })
})

describe('tax year in the form', () => {
  it('defaults to 2026 and maps the select value to the tax year', () => {
    expect(defaultEmployeeValues.taxYear).toBe('2026')
    expect(toGrossToNetInput(withValues({ taxYear: '2025' })).taxYear).toBe(2025)
    expect(toGrossToNetInput(withValues({ taxYear: '2026' })).taxYear).toBe(2026)
  })

  it('calculates with the rules of the chosen year', () => {
    // Class I, 4,000 € a month: the lower basic allowance of 2025 means more wage tax
    expect(netFor({ taxYear: '2025' }).wageTax).toBeGreaterThan(netFor({}).wageTax)
    expect(netFor({ taxYear: '2025' }).monthlyNet).toBeLessThan(netFor({}).monthlyNet)
  })
})

describe('calculation with the new inputs', () => {
  it('charges the Saxony care rate (2.3 % + 0.6 % childless surcharge)', () => {
    expect(netFor({ federalState: 'sachsen' }).care).toBe(116)
  })

  it('charges no childless surcharge below 23', () => {
    expect(netFor({ age: 22 }).care).toBe(72)
  })

  it('takes church tax as 8 % of the wage tax in Bavaria', () => {
    const result = netFor({ hasChurchTax: true, federalState: 'bayern' })
    expect(result.churchTax).toBeCloseTo(result.wageTax * 0.08, 1)
  })

  it('uses the premium minus the employer subsidy for private insurance', () => {
    const result = netFor({
      healthInsuranceType: 'private',
      privateMonthlyPremium: 600,
      hasEmployerSubsidy: true,
    })
    expect(result.health).toBe(300)
    expect(result.care).toBe(0)
  })

  it('gives the same result for an annual gross as for the monthly equivalent', () => {
    expect(netFor({ period: 'year', grossAmount: 48_000 })).toEqual(netFor({}))
  })

  it('has no pension contribution for employees who are not insured', () => {
    const result = netFor({ isPensionInsured: false })
    expect(result.pension).toBe(0)
    expect(result.monthlyNet).toBeGreaterThan(netFor({}).monthlyNet)
  })
})

describe('formatAmountWithPeriod', () => {
  const periodLabels = { month: 'Monat', year: 'Jahr' }
  const formatCurrency = (value: number) => `${value} €`

  it('names the period next to the amount', () => {
    expect(formatAmountWithPeriod(4000, 'month', formatCurrency, periodLabels)).toBe(
      '4000 € / Monat',
    )
    expect(formatAmountWithPeriod(48_000, 'year', formatCurrency, periodLabels)).toBe(
      '48000 € / Jahr',
    )
  })
})
