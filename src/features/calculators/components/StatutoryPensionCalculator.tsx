import { CalculatorFieldList } from '@/features/calculators/components/CalculatorFieldList'
import { CalculatorPageLayout } from '@/features/calculators/components/CalculatorPageLayout'
import type { RetirementAge } from '@/features/calculators/engine/retirementAge'
import { calculateStatutoryPension } from '@/features/calculators/engine/statutoryPension'
import { useCalculatorForm } from '@/features/calculators/hooks/useCalculatorForm'
import { buildLeadMessage } from '@/features/calculators/lib/buildLeadMessage'
import {
  statutoryPensionSchema,
  type StatutoryPensionFormValues,
} from '@/features/calculators/schemas/retirementSchemas'
import type {
  CalculatorFieldDefinition,
  ResultMetric,
} from '@/features/calculators/types'
import { useFormatters } from '@/hooks/useFormatters'
import { useI18n } from '@/i18n/useI18n'
import { CURRENT_YEAR } from '@/lib/currentYear'

const defaultStatutoryPensionValues: StatutoryPensionFormValues = {
  currentPoints: 15,
  birthYear: 1985,
  annualGross: 45_000,
  salaryGrowthPercent: 2,
  inflationPercent: 2,
  pensionAdjustmentPercent: 3,
}

const fieldDefinitions: CalculatorFieldDefinition<keyof StatutoryPensionFormValues>[] = [
  { kind: 'number', name: 'currentPoints' },
  { kind: 'number', name: 'birthYear' },
  { kind: 'number', name: 'annualGross', unit: 'euro' },
  { kind: 'number', name: 'salaryGrowthPercent', unit: 'percent' },
  { kind: 'number', name: 'inflationPercent', unit: 'percent' },
  { kind: 'number', name: 'pensionAdjustmentPercent', unit: 'percent' },
]

const formatRetirementAge = (
  { years, months }: RetirementAge,
  units: { years: string; months: string },
): string =>
  months === 0
    ? `${years} ${units.years}`
    : `${years} ${units.years} ${months} ${units.months}`

export function StatutoryPensionCalculator() {
  const { messages } = useI18n()
  const { units } = messages.calculatorPages
  const { fields, hints, results, note } = messages.calculatorPages.rentenrechner
  const format = useFormatters()
  const form = useCalculatorForm(statutoryPensionSchema, defaultStatutoryPensionValues)
  const { inputs } = form

  const result =
    inputs && calculateStatutoryPension({ ...inputs, referenceYear: CURRENT_YEAR })
  const metrics: ResultMetric[] | null = result && [
    {
      id: 'monthlyPensionToday',
      label: results.monthlyPensionToday,
      value: format.currency(result.monthlyPensionToday, 2),
      isPrimary: true,
    },
    {
      id: 'pensionGap',
      label: results.pensionGap,
      value: format.currency(result.pensionGap, 2),
    },
    {
      id: 'lastMonthlyGross',
      label: results.lastMonthlyGross,
      value: format.currency(result.lastMonthlyGross, 2),
    },
    {
      id: 'monthlyPension',
      label: results.monthlyPension,
      value: format.currency(result.monthlyPension, 2),
    },
    {
      id: 'totalPoints',
      label: results.totalPoints,
      value: format.number(result.totalPoints, 2),
    },
    {
      id: 'retirementAge',
      label: results.retirementAge,
      value: formatRetirementAge(result.retirementAge, units),
    },
  ]

  const lead =
    inputs && metrics
      ? {
          consultationTopic: 'retirement-provision',
          message: buildLeadMessage(messages.calculators.items.rentenrechner.title, [
            { label: fields.annualGross, value: format.currency(inputs.annualGross) },
            ...metrics.slice(0, 2),
          ]),
        }
      : null

  return (
    <CalculatorPageLayout
      calculatorId="rentenrechner"
      calculation={form.calculation}
      metrics={metrics}
      lead={lead}
      note={note}
      fields={
        <CalculatorFieldList
          definitions={fieldDefinitions}
          labels={fields}
          hints={hints}
          form={form}
        />
      }
    />
  )
}
