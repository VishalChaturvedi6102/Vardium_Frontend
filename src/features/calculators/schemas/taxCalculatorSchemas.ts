import { z } from 'zod'
import { MONTHS_PER_YEAR, toMonthlyAmount } from '@/features/calculators/lib/grossPeriod'
import { FEDERAL_STATE_IDS } from '@/features/calculators/parameters/federalStates'
import { SUPPORTED_MONTHLY_GROSS } from '@/features/calculators/parameters/supportedGross'
import {
  addFieldIssues,
  conditionalNumber,
} from '@/features/calculators/schemas/conditionalFields'
import { numberField } from '@/features/calculators/schemas/numberField'
import { taxClassField, taxYearField } from '@/features/calculators/schemas/sharedFields'
import type { CalculatorValidationKey } from '@/features/calculators/types'

const churchTaxValues = ['none', '8', '9'] as const
const periodValues = ['month', 'year'] as const
const healthInsuranceTypeValues = ['statutory', 'voluntary', 'private'] as const
const carTypeValues = ['combustion', 'hybrid', 'electric'] as const

const MONTHLY_NET_RANGE = { min: 500, max: 50_000 }
const PRIVATE_PREMIUM_RANGE = { min: 0, max: 3000 }
const WEEKLY_HOURS_RANGE = { min: 5, max: 80 }

// Everything about the employee except the amount and its period
const employeeDetailShape = {
  taxYear: taxYearField,
  taxClass: taxClassField,
  federalState: z.enum(FEDERAL_STATE_IDS),
  hasChurchTax: z.boolean(),
  age: numberField(16, 100, { isInteger: true }),
  childrenCount: numberField(0, 10, { isInteger: true }),
  childAllowanceCount: numberField(0, 10, { isHalfStep: true }),
  healthInsuranceType: z.enum(healthInsuranceTypeValues),
  privateMonthlyPremium: conditionalNumber,
  hasEmployerSubsidy: z.boolean(),
  healthAdditionalRatePercent: numberField(0, 6),
  isPensionInsured: z.boolean(),
  isUnemploymentInsured: z.boolean(),
  annualTaxAllowance: numberField(0, 200_000),
  monthlyNonCashBenefit: numberField(0, 10_000),
}

// Employee inputs shared by gross-net, employer cost, part-time and company pension
const employeeShape = {
  period: z.enum(periodValues),
  grossAmount: conditionalNumber,
  ...employeeDetailShape,
}

type AmountField = 'grossAmount' | 'netAmount'
type AmountRange = { min: number; max: number }
type ValidatedEmployeeValues = Pick<
  z.infer<z.ZodObject<typeof employeeShape>>,
  'period' | 'healthInsuranceType' | 'privateMonthlyPremium'
> &
  Partial<Record<AmountField, number>>

// The monthly range of the amount scales with the chosen period; the premium only matters when private
const validateEmployee =
  (amountField: AmountField, monthlyRange: AmountRange) =>
  (values: ValidatedEmployeeValues, context: z.core.$RefinementCtx): void => {
    const periodFactor = values.period === 'year' ? MONTHS_PER_YEAR : 1
    addFieldIssues(
      context,
      amountField,
      numberField(monthlyRange.min * periodFactor, monthlyRange.max * periodFactor),
      values[amountField],
    )

    if (values.healthInsuranceType === 'private') {
      addFieldIssues(
        context,
        'privateMonthlyPremium',
        numberField(PRIVATE_PREMIUM_RANGE.min, PRIVATE_PREMIUM_RANGE.max),
        values.privateMonthlyPremium,
      )
    }
  }

const validateGrossEmployee = validateEmployee('grossAmount', SUPPORTED_MONTHLY_GROSS)

export const grossToNetSchema = z.object(employeeShape).superRefine(validateGrossEmployee)

export const netToGrossSchema = z
  .object({
    period: z.enum(periodValues),
    netAmount: conditionalNumber,
    ...employeeDetailShape,
  })
  .superRefine(validateEmployee('netAmount', MONTHLY_NET_RANGE))

const conversionTooHighKey: CalculatorValidationKey = 'conversionTooHigh'

export const companyPensionSchema = z
  .object({
    ...employeeShape,
    monthlyConversion: numberField(0, 2000),
    employerSubsidyPercent: numberField(0, 100),
  })
  .superRefine(validateGrossEmployee)
  // Practical limit: at most half of the gross salary can be converted
  .refine(
    (pension) =>
      !Number.isFinite(pension.grossAmount) ||
      pension.monthlyConversion <=
        toMonthlyAmount(pension.grossAmount, pension.period) / 2,
    { path: ['monthlyConversion'], message: conversionTooHighKey },
  )

const partTimeOutOfRangeKey: CalculatorValidationKey = 'partTimeGrossOutOfRange'

export const partTimeSchema = z
  .object({
    ...employeeShape,
    currentWeeklyHours: numberField(WEEKLY_HOURS_RANGE.min, WEEKLY_HOURS_RANGE.max),
    newWeeklyHours: numberField(WEEKLY_HOURS_RANGE.min, WEEKLY_HOURS_RANGE.max),
  })
  .superRefine(validateGrossEmployee)
  // The pro-rata gross must stay inside the range the salary calculators support
  .refine(
    ({ grossAmount, period, currentWeeklyHours, newWeeklyHours }) => {
      const changedGross =
        (toMonthlyAmount(grossAmount, period) * newWeeklyHours) / currentWeeklyHours
      return (
        !Number.isFinite(changedGross) ||
        (changedGross >= SUPPORTED_MONTHLY_GROSS.min &&
          changedGross <= SUPPORTED_MONTHLY_GROSS.max)
      )
    },
    {
      path: ['newWeeklyHours'],
      message: `${partTimeOutOfRangeKey}|${SUPPORTED_MONTHLY_GROSS.min}|${SUPPORTED_MONTHLY_GROSS.max}`,
    },
  )

export const companyCarSchema = z.object({
  listPrice: numberField(1000, 500_000),
  carType: z.enum(carTypeValues),
  oneWayCommuteKm: numberField(0, 500),
  monthlyOwnContribution: numberField(0, 5000),
})

export const basicPensionSchema = z.object({
  taxableIncome: numberField(0, 5_000_000),
  assessment: z.enum(['single', 'joint']),
  annualContribution: numberField(0, 200_000),
  existingPensionContributions: numberField(0, 200_000),
  churchTax: z.enum(churchTaxValues),
})

export const healthInsuranceSchema = z.object({
  monthlyIncome: numberField(1000, 50_000),
  employmentStatus: z.enum(['employee', 'selfEmployed']),
  healthAdditionalRatePercent: numberField(0, 6),
  childrenCount: numberField(0, 10, { isInteger: true }),
  privateMonthlyPremium: numberField(0, 3000),
})

export const healthFundComparisonSchema = z.object({
  monthlyIncome: numberField(1000, 50_000),
  employmentStatus: z.enum(['employee', 'selfEmployed']),
  currentRatePercent: numberField(0, 6),
  newRatePercent: numberField(0, 6),
})

export type GrossToNetFormValues = z.infer<typeof grossToNetSchema>
export type NetToGrossFormValues = z.infer<typeof netToGrossSchema>
export type PartTimeFormValues = z.infer<typeof partTimeSchema>
export type CompanyCarFormValues = z.infer<typeof companyCarSchema>
// Employee inputs that are the same in every salary mode
export type EmployeeDetailValues = Omit<GrossToNetFormValues, 'period' | 'grossAmount'>
export type CompanyPensionFormValues = z.infer<typeof companyPensionSchema>
export type BasicPensionFormValues = z.infer<typeof basicPensionSchema>
export type HealthInsuranceFormValues = z.infer<typeof healthInsuranceSchema>
export type HealthFundComparisonFormValues = z.infer<typeof healthFundComparisonSchema>
