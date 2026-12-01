import { z } from 'zod'
import type { BafoegInsurance } from '@/features/calculators/engine/bafoeg'
import {
  addFieldIssues,
  conditionalNumber,
} from '@/features/calculators/schemas/conditionalFields'
import { numberField } from '@/features/calculators/schemas/numberField'
import type { CalculatorValidationKey } from '@/features/calculators/types'

const bafoegInsuranceValues = [
  'family',
  'student',
  'voluntary',
  'private',
] as const satisfies readonly BafoegInsurance[]
const householdTypeValues = ['single', 'singleParent', 'couple'] as const

const ADULT_AGE_RANGE = { min: 18, max: 100 }
const childrenUnder7TooHighKey: CalculatorValidationKey = 'childrenUnder7TooHigh'

export const bafoegSchema = z.object({
  studentAge: numberField(16, 70, { isInteger: true }),
  livesWithParents: z.boolean(),
  insurance: z.enum(bafoegInsuranceValues),
  childrenUnder14: numberField(0, 5, { isInteger: true }),
  parentsMarried: z.boolean(),
  parentsAnnualIncome: numberField(0, 1_000_000),
  otherChildrenOfParents: numberField(0, 8, { isInteger: true }),
  ownMonthlyGross: numberField(0, 10_000),
  assets: numberField(0, 1_000_000),
})

export const bafoegRepaymentSchema = z.object({
  loanAmount: numberField(0, 100_000),
  monthlyInstalment: numberField(130, 10_000),
  studyEndYear: numberField(2000, 2080, { isInteger: true }),
  earlyRepaymentAmount: numberField(0, 100_000),
})

const basicIncomeSupportObject = z.object({
  householdType: z.enum(householdTypeValues),
  age: numberField(ADULT_AGE_RANGE.min, ADULT_AGE_RANGE.max, { isInteger: true }),
  partnerAge: conditionalNumber,
  childrenUnder6: numberField(0, 8, { isInteger: true }),
  children6to13: numberField(0, 8, { isInteger: true }),
  children14to17: numberField(0, 8, { isInteger: true }),
  childrenUnder7: conditionalNumber,
  childrenUnder16: conditionalNumber,
  isPregnant: z.boolean(),
  housingCosts: numberField(0, 5000),
  monthlyGrossEarnings: numberField(0, 20_000),
  monthlyNetEarnings: numberField(0, 20_000),
  otherIncome: numberField(0, 20_000),
  assets: numberField(0, 5_000_000),
})

type BasicIncomeSupportValues = z.infer<typeof basicIncomeSupportObject>

// The partner's age counts for couples; the child counts for the additional need of single parents
function validateHousehold(
  values: BasicIncomeSupportValues,
  context: z.core.$RefinementCtx,
): void {
  if (values.householdType === 'couple') {
    addFieldIssues(
      context,
      'partnerAge',
      numberField(ADULT_AGE_RANGE.min, ADULT_AGE_RANGE.max, { isInteger: true }),
      values.partnerAge,
    )
  }
  if (values.householdType !== 'singleParent') return

  const children = values.childrenUnder6 + values.children6to13 + values.children14to17
  addFieldIssues(
    context,
    'childrenUnder16',
    numberField(0, children, { isInteger: true }),
    values.childrenUnder16,
  )
  addFieldIssues(
    context,
    'childrenUnder7',
    numberField(0, children, { isInteger: true }),
    values.childrenUnder7,
  )
  if (values.childrenUnder7 > values.childrenUnder16) {
    context.addIssue({
      code: 'custom',
      path: ['childrenUnder7'],
      message: childrenUnder7TooHighKey,
    })
  }
}

export const basicIncomeSupportSchema =
  basicIncomeSupportObject.superRefine(validateHousehold)

export const protectedAssetsSchema = z
  .object({
    age: numberField(ADULT_AGE_RANGE.min, ADULT_AGE_RANGE.max, { isInteger: true }),
    hasPartner: z.boolean(),
    partnerAge: conditionalNumber,
    childrenCount: numberField(0, 10, { isInteger: true }),
    assets: numberField(0, 10_000_000),
  })
  .superRefine((values, context) => {
    if (!values.hasPartner) return
    addFieldIssues(
      context,
      'partnerAge',
      numberField(ADULT_AGE_RANGE.min, ADULT_AGE_RANGE.max, { isInteger: true }),
      values.partnerAge,
    )
  })

export type BafoegFormValues = z.infer<typeof bafoegSchema>
export type BafoegRepaymentFormValues = z.infer<typeof bafoegRepaymentSchema>
export type BasicIncomeSupportFormValues = z.infer<typeof basicIncomeSupportSchema>
export type ProtectedAssetsFormValues = z.infer<typeof protectedAssetsSchema>
