import { z } from 'zod'
import { numberField } from '@/features/calculators/schemas/numberField'
import { taxClassField } from '@/features/calculators/schemas/sharedFields'
import type { CalculatorValidationKey } from '@/features/calculators/types'

const actualGrossTooHighKey: CalculatorValidationKey = 'actualGrossTooHigh'

export const unemploymentBenefitSchema = z.object({
  monthlyGross: numberField(100, 50_000),
  taxClass: taxClassField,
  hasChild: z.boolean(),
  age: numberField(16, 67, { isInteger: true }),
  insuredMonths: numberField(0, 60, { isInteger: true }),
})

export const shortTimeWorkSchema = z
  .object({
    targetGross: numberField(100, 50_000),
    actualGross: numberField(0, 50_000),
    taxClass: taxClassField,
    hasChild: z.boolean(),
  })
  .refine(
    ({ targetGross, actualGross }) =>
      !Number.isFinite(targetGross) ||
      !Number.isFinite(actualGross) ||
      actualGross <= targetGross,
    { path: ['actualGross'], message: actualGrossTooHighKey },
  )

export const parentalAllowanceSchema = z.object({
  monthlyGross: numberField(0, 50_000),
  taxClass: taxClassField,
  hasChurchTax: z.boolean(),
  siblingsUnder3: numberField(0, 5, { isInteger: true }),
  siblingsUnder6: numberField(0, 5, { isInteger: true }),
  additionalBornChildren: numberField(0, 3, { isInteger: true }),
})

export const survivorPensionSchema = z.object({
  deceasedMonthlyPension: numberField(0, 10_000),
  pensionType: z.enum(['large', 'small']),
  isOldLaw: z.boolean(),
  ownNetIncome: numberField(0, 20_000),
  orphanChildren: numberField(0, 10, { isInteger: true }),
})

export type UnemploymentBenefitFormValues = z.infer<typeof unemploymentBenefitSchema>
export type ShortTimeWorkFormValues = z.infer<typeof shortTimeWorkSchema>
export type ParentalAllowanceFormValues = z.infer<typeof parentalAllowanceSchema>
export type SurvivorPensionFormValues = z.infer<typeof survivorPensionSchema>
