import { z } from 'zod'
import type { InheritanceRelationship } from '@/features/calculators/engine/inheritanceTax'
import { numberField } from '@/features/calculators/schemas/numberField'
import { tradeTax } from '@/features/calculators/parameters/tradeTax'

export const inheritanceRelationshipValues = [
  'spouse',
  'child',
  'grandchild',
  'grandchildOfDeceasedChild',
  'parent',
  'sibling',
  'nieceNephew',
  'inLaw',
  'divorcedSpouse',
  'other',
] as const satisfies readonly InheritanceRelationship[]

const MAX_ASSET_VALUE = 1_000_000_000

// One form for inheritance and gift tax: fields that only apply to one of them keep valid defaults
export const acquisitionTaxSchema = z.object({
  relationship: z.enum(inheritanceRelationshipValues),
  assetValue: numberField(0, MAX_ASSET_VALUE),
  debts: numberField(0, MAX_ASSET_VALUE),
  householdGoodsValue: numberField(0, MAX_ASSET_VALUE),
  familyHomeValue: numberField(0, MAX_ASSET_VALUE),
  familyHomeAreaSqm: numberField(0, 5_000),
  isFamilyHomeKept: z.boolean(),
  previousAcquisitions: numberField(0, MAX_ASSET_VALUE),
  heirAge: numberField(0, 120, { isInteger: true }),
  spousePensionCapital: numberField(0, MAX_ASSET_VALUE),
})

export const tradeTaxSchema = z.object({
  profit: numberField(0, 100_000_000),
  debtInterest: numberField(0, 1_000_000_000),
  movableRents: numberField(0, 1_000_000_000),
  immovableRents: numberField(0, 1_000_000_000),
  licenseFees: numberField(0, 1_000_000_000),
  reductions: numberField(0, 100_000_000),
  assessmentRate: numberField(tradeTax.minimumAssessmentRate, 900),
  taxableIncome: numberField(0, 100_000_000),
  otherIncome: numberField(0, 100_000_000),
  isJointAssessment: z.boolean(),
})

export type AcquisitionTaxFormValues = z.infer<typeof acquisitionTaxSchema>
export type TradeTaxFormValues = z.infer<typeof tradeTaxSchema>
