import { describe, expect, it } from 'vitest'
import {
  calculateInheritanceTax,
  calculateInheritanceTaxAmount,
  type InheritanceTaxInput,
} from '@/features/calculators/engine/inheritanceTax'

const baseInput: InheritanceTaxInput = {
  type: 'inheritance',
  relationship: 'child',
  assetValue: 1_000_000,
  debts: 0,
  householdGoodsValue: 0,
  familyHomeValue: 0,
  familyHomeAreaSqm: 0,
  isFamilyHomeKept: false,
  previousAcquisitions: 0,
  heirAge: 30,
  spousePensionCapital: 0,
}

describe('calculateInheritanceTaxAmount', () => {
  it('applies the plain rate inside a bracket', () => {
    expect(calculateInheritanceTaxAmount(50_000, 'I')).toBe(3_500)
    expect(calculateInheritanceTaxAmount(585_000, 'I')).toBe(87_750)
  })

  it('limits the extra tax just above a bracket limit (§ 19 Abs. 3)', () => {
    // 75,000 × 7 % = 5,250, plus half of the 1,000 above the limit
    expect(calculateInheritanceTaxAmount(76_000, 'I')).toBe(5_750)
  })

  it('charges class III a flat 30 % up to 6 million and 50 % above', () => {
    expect(calculateInheritanceTaxAmount(100_000, 'III')).toBe(30_000)
    expect(calculateInheritanceTaxAmount(20_000_000, 'III')).toBe(10_000_000)
  })
})

describe('calculateInheritanceTax', () => {
  it('taxes a child inheritance after allowance and funeral lump sum', () => {
    const result = calculateInheritanceTax(baseInput)
    // 1,000,000 − 15,000 − 400,000 = 585,000 at 15 %
    expect(result.taxClass).toBe('I')
    expect(result.taxableAmount).toBe(585_000)
    expect(result.tax).toBe(87_750)
  })

  it('adds the special pension allowance for a spouse', () => {
    const result = calculateInheritanceTax({ ...baseInput, relationship: 'spouse' })
    // allowance 500,000 + 256,000; 985,000 − 756,000 = 229,000 at 11 %
    expect(result.allowance).toBe(756_000)
    expect(result.tax).toBe(25_190)
  })

  it('reduces the special pension allowance by survivor pensions', () => {
    const result = calculateInheritanceTax({
      ...baseInput,
      relationship: 'spouse',
      spousePensionCapital: 100_000,
    })
    expect(result.allowance).toBe(656_000)
  })

  it('gives children an age-based special allowance', () => {
    const result = calculateInheritanceTax({ ...baseInput, heirAge: 4 })
    expect(result.allowance).toBe(452_000)
    expect(calculateInheritanceTax({ ...baseInput, heirAge: 28 }).allowance).toBe(400_000)
  })

  it('treats parents as class I for inheritances and class II for gifts', () => {
    const parent = { ...baseInput, relationship: 'parent' } as const
    expect(calculateInheritanceTax(parent).allowance).toBe(100_000)
    const gift = calculateInheritanceTax({ ...parent, type: 'gift' })
    expect(gift.taxClass).toBe('II')
    expect(gift.allowance).toBe(20_000)
  })

  it('has no funeral lump sum for gifts', () => {
    const result = calculateInheritanceTax({
      ...baseInput,
      type: 'gift',
      assetValue: 500_000,
    })
    // 500,000 − 400,000 = 100,000 at 11 %
    expect(result.taxableAmount).toBe(100_000)
    expect(result.tax).toBe(11_000)
  })

  it('exempts household goods up to the limit', () => {
    const result = calculateInheritanceTax({ ...baseInput, householdGoodsValue: 60_000 })
    expect(result.exemptAmount).toBe(41_000)
    const otherClass = calculateInheritanceTax({
      ...baseInput,
      relationship: 'sibling',
      householdGoodsValue: 60_000,
    })
    expect(otherClass.exemptAmount).toBe(12_000)
  })

  it('exempts the family home of a spouse, and of a child up to 200 m²', () => {
    const home = {
      familyHomeValue: 800_000,
      familyHomeAreaSqm: 160,
      isFamilyHomeKept: true,
    }
    expect(
      calculateInheritanceTax({ ...baseInput, ...home, relationship: 'spouse' })
        .exemptAmount,
    ).toBe(800_000)
    expect(calculateInheritanceTax({ ...baseInput, ...home }).exemptAmount).toBe(800_000)
    const large = { ...home, familyHomeAreaSqm: 400 }
    expect(calculateInheritanceTax({ ...baseInput, ...large }).exemptAmount).toBe(400_000)
  })

  it('does not exempt the home when it is not kept, or for other relatives', () => {
    const home = { familyHomeValue: 800_000, familyHomeAreaSqm: 100 }
    expect(
      calculateInheritanceTax({ ...baseInput, ...home, isFamilyHomeKept: false })
        .exemptAmount,
    ).toBe(0)
    expect(
      calculateInheritanceTax({
        ...baseInput,
        ...home,
        isFamilyHomeKept: true,
        relationship: 'sibling',
      }).exemptAmount,
    ).toBe(0)
  })

  it('subtracts debts and pays no tax below the allowance', () => {
    const result = calculateInheritanceTax({
      ...baseInput,
      assetValue: 300_000,
      debts: 50_000,
    })
    expect(result.tax).toBe(0)
    expect(result.amountAfterTax).toBe(250_000)
  })

  it('rounds the taxable amount down to full 100 euros', () => {
    const result = calculateInheritanceTax({ ...baseInput, assetValue: 500_099 })
    // 500,099 − 15,000 − 400,000 = 85,099 → 85,000
    expect(result.taxableAmount).toBe(85_000)
  })

  it('adds earlier acquisitions and deducts the tax already due', () => {
    const result = calculateInheritanceTax({
      ...baseInput,
      type: 'gift',
      assetValue: 200_000,
      previousAcquisitions: 400_000,
    })
    // total 600,000 − 400,000 = 200,000 at 11 % = 22,000; earlier gift stayed tax-free
    expect(result.taxableAmount).toBe(200_000)
    expect(result.tax).toBe(22_000)
  })

  it('caps the extra tax at half of the new acquisition (§ 14 Abs. 3)', () => {
    const result = calculateInheritanceTax({
      ...baseInput,
      relationship: 'other',
      type: 'gift',
      assetValue: 20_000,
      previousAcquisitions: 6_010_000,
    })
    // taxable 5,990,000 → 6,010,000 crosses the 50 % bracket: extra tax 10,500 > 50 % of 20,000
    expect(result.tax).toBe(10_000)
  })
})
