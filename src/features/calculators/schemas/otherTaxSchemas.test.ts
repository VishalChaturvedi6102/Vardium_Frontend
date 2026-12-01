import { describe, expect, it } from 'vitest'
import {
  acquisitionTaxSchema,
  inheritanceRelationshipValues,
  tradeTaxSchema,
} from '@/features/calculators/schemas/otherTaxSchemas'
import { relationshipRules } from '@/features/calculators/parameters/inheritanceTax'

const validAcquisition = {
  relationship: 'child',
  assetValue: 500_000,
  debts: 0,
  householdGoodsValue: 0,
  familyHomeValue: 0,
  familyHomeAreaSqm: 150,
  isFamilyHomeKept: false,
  previousAcquisitions: 0,
  heirAge: 30,
  spousePensionCapital: 0,
}

const validTradeTax = {
  profit: 100_000,
  debtInterest: 0,
  movableRents: 0,
  immovableRents: 0,
  licenseFees: 0,
  reductions: 0,
  assessmentRate: 400,
  taxableIncome: 90_000,
  otherIncome: 0,
  isJointAssessment: false,
}

describe('acquisition tax form', () => {
  it('accepts valid values', () => {
    expect(acquisitionTaxSchema.safeParse(validAcquisition).success).toBe(true)
  })

  it('lists every relationship of the rule table', () => {
    expect([...inheritanceRelationshipValues].sort()).toEqual(
      Object.keys(relationshipRules).sort(),
    )
  })

  it('rejects unknown relationships and negative amounts', () => {
    expect(
      acquisitionTaxSchema.safeParse({ ...validAcquisition, relationship: 'cousin' })
        .success,
    ).toBe(false)
    expect(
      acquisitionTaxSchema.safeParse({ ...validAcquisition, debts: -1 }).success,
    ).toBe(false)
  })

  it('requires a whole-number age', () => {
    expect(
      acquisitionTaxSchema.safeParse({ ...validAcquisition, heirAge: 30.5 }).success,
    ).toBe(false)
  })
})

describe('trade tax form', () => {
  it('accepts valid values', () => {
    expect(tradeTaxSchema.safeParse(validTradeTax).success).toBe(true)
  })

  it('rejects a municipal rate below the 200 % minimum', () => {
    expect(
      tradeTaxSchema.safeParse({ ...validTradeTax, assessmentRate: 199 }).success,
    ).toBe(false)
    expect(
      tradeTaxSchema.safeParse({ ...validTradeTax, assessmentRate: 200 }).success,
    ).toBe(true)
  })

  it('rejects a negative profit', () => {
    expect(tradeTaxSchema.safeParse({ ...validTradeTax, profit: -1 }).success).toBe(false)
  })
})
