import { z } from 'zod'
import { numberField } from '@/features/calculators/schemas/numberField'
import { taxClassField, taxYearField } from '@/features/calculators/schemas/sharedFields'

export const commuterAllowanceSchema = z.object({
  taxYear: taxYearField,
  oneWayKm: numberField(1, 500, { isInteger: true }),
  workingDays: numberField(1, 366, { isInteger: true }),
  usesOwnCar: z.boolean(),
  otherWorkExpenses: numberField(0, 100_000),
  annualGross: numberField(5000, 500_000),
  taxClass: taxClassField,
})

export type CommuterAllowanceFormValues = z.infer<typeof commuterAllowanceSchema>
