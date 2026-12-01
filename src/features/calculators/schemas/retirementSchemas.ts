import { z } from 'zod'
import { numberField } from '@/features/calculators/schemas/numberField'

export const statutoryPensionSchema = z.object({
  currentPoints: numberField(0, 100),
  birthYear: numberField(1940, 2010, { isInteger: true }),
  annualGross: numberField(0, 500_000),
  salaryGrowthPercent: numberField(-5, 10),
  inflationPercent: numberField(0, 10),
  pensionAdjustmentPercent: numberField(0, 10),
})

export const pensionPointsSchema = z.object({
  annualGross: numberField(0, 500_000),
  years: numberField(1, 50, { isInteger: true }),
})

export const riesterSchema = z.object({
  annualGross: numberField(0, 500_000),
  childrenBorn2007OrEarlier: numberField(0, 10, { isInteger: true }),
  childrenBorn2008OrLater: numberField(0, 10, { isInteger: true }),
})

export type StatutoryPensionFormValues = z.infer<typeof statutoryPensionSchema>
export type PensionPointsFormValues = z.infer<typeof pensionPointsSchema>
export type RiesterFormValues = z.infer<typeof riesterSchema>
