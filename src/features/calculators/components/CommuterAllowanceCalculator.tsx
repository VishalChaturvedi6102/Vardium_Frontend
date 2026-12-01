import { CalculatorFieldList } from '@/features/calculators/components/CalculatorFieldList'
import { CalculatorPageLayout } from '@/features/calculators/components/CalculatorPageLayout'
import { calculateCommuterAllowance } from '@/features/calculators/engine/commuterAllowance'
import type { TaxClass } from '@/features/calculators/engine/taxClass'
import { useCalculatorForm } from '@/features/calculators/hooks/useCalculatorForm'
import { buildLeadMessage } from '@/features/calculators/lib/buildLeadMessage'
import type { TaxYear } from '@/features/calculators/parameters/taxYearTypes'
import {
  commuterAllowanceSchema,
  type CommuterAllowanceFormValues,
} from '@/features/calculators/schemas/commuterAllowanceSchema'
import type {
  CalculatorFieldDefinition,
  ResultMetric,
} from '@/features/calculators/types'
import { useFormatters } from '@/hooks/useFormatters'
import { useI18n } from '@/i18n/useI18n'

const defaultCommuterAllowanceValues: CommuterAllowanceFormValues = {
  taxYear: '2026',
  oneWayKm: 25,
  workingDays: 220,
  usesOwnCar: true,
  otherWorkExpenses: 0,
  annualGross: 45_000,
  taxClass: '1',
}

const fieldDefinitions: CalculatorFieldDefinition<keyof CommuterAllowanceFormValues>[] = [
  { kind: 'select', name: 'taxYear', optionGroup: 'taxYear' },
  { kind: 'number', name: 'oneWayKm', unit: 'kilometers' },
  { kind: 'number', name: 'workingDays' },
  { kind: 'checkbox', name: 'usesOwnCar' },
  { kind: 'number', name: 'otherWorkExpenses', unit: 'euro' },
  { kind: 'number', name: 'annualGross', unit: 'euro' },
  { kind: 'select', name: 'taxClass', optionGroup: 'taxClass' },
]

export function CommuterAllowanceCalculator() {
  const { messages } = useI18n()
  const { fields, hints, results, note } = messages.calculatorPages.pendlerpauschale
  const format = useFormatters()
  const form = useCalculatorForm(commuterAllowanceSchema, defaultCommuterAllowanceValues)
  const { inputs } = form

  const result =
    inputs &&
    calculateCommuterAllowance({
      ...inputs,
      taxYear: Number(inputs.taxYear) as TaxYear,
      taxClass: Number(inputs.taxClass) as TaxClass,
    })
  const metrics: ResultMetric[] | null = result && [
    {
      id: 'taxSaving',
      label: results.taxSaving,
      value: format.currency(result.taxSaving, 2),
      isPrimary: true,
    },
    {
      id: 'allowance',
      label: results.allowance,
      value: format.currency(result.allowance, 2),
    },
    {
      id: 'dailyAllowance',
      label: results.dailyAllowance,
      value: format.currency(result.dailyAllowance, 2),
    },
    {
      id: 'additionalDeduction',
      label: results.additionalDeduction,
      value: format.currency(result.additionalDeduction, 2),
    },
  ]

  const lead =
    inputs && metrics
      ? {
          consultationTopic: 'other',
          message: buildLeadMessage(messages.calculators.items.pendlerpauschale.title, [
            { label: fields.oneWayKm, value: `${inputs.oneWayKm} km` },
            ...metrics.slice(0, 2),
          ]),
        }
      : null

  return (
    <CalculatorPageLayout
      calculatorId="pendlerpauschale"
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
