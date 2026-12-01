import { CalculatorFieldList } from '@/features/calculators/components/CalculatorFieldList'
import { CalculatorPageLayout } from '@/features/calculators/components/CalculatorPageLayout'
import { calculateSurvivorPension } from '@/features/calculators/engine/survivorPension'
import { useCalculatorForm } from '@/features/calculators/hooks/useCalculatorForm'
import { buildLeadMessage } from '@/features/calculators/lib/buildLeadMessage'
import {
  survivorPensionSchema,
  type SurvivorPensionFormValues,
} from '@/features/calculators/schemas/benefitSchemas'
import type {
  CalculatorFieldDefinition,
  ResultMetric,
} from '@/features/calculators/types'
import { useFormatters } from '@/hooks/useFormatters'
import { useI18n } from '@/i18n/useI18n'

const defaultSurvivorPensionValues: SurvivorPensionFormValues = {
  deceasedMonthlyPension: 1800,
  pensionType: 'large',
  isOldLaw: false,
  ownNetIncome: 1200,
  orphanChildren: 0,
}

const fieldDefinitions: CalculatorFieldDefinition<keyof SurvivorPensionFormValues>[] = [
  { kind: 'number', name: 'deceasedMonthlyPension', unit: 'euro' },
  { kind: 'select', name: 'pensionType', optionGroup: 'survivorPensionType' },
  { kind: 'checkbox', name: 'isOldLaw' },
  { kind: 'number', name: 'ownNetIncome', unit: 'euro' },
  { kind: 'number', name: 'orphanChildren' },
]

export function SurvivorPensionCalculator() {
  const { messages } = useI18n()
  const { fields, hints, results, note } = messages.calculatorPages.witwenrente
  const format = useFormatters()
  const form = useCalculatorForm(survivorPensionSchema, defaultSurvivorPensionValues)
  const { inputs } = form

  const result = inputs && calculateSurvivorPension(inputs)
  const metrics: ResultMetric[] | null = result && [
    {
      id: 'monthlyPension',
      label: results.monthlyPension,
      value: format.currency(result.monthlyPension, 2),
      isPrimary: true,
    },
    {
      id: 'firstThreeMonthsPension',
      label: results.firstThreeMonthsPension,
      value: format.currency(result.firstThreeMonthsPension, 2),
    },
    {
      id: 'grossPension',
      label: results.grossPension,
      value: format.currency(result.grossPension, 2),
    },
    {
      id: 'offsetAmount',
      label: results.offsetAmount,
      value: format.currency(result.offsetAmount, 2),
    },
    {
      id: 'incomeAllowance',
      label: results.incomeAllowance,
      value: format.currency(result.incomeAllowance, 2),
    },
  ]

  const lead =
    inputs && metrics
      ? {
          consultationTopic: 'retirement-provision',
          message: buildLeadMessage(messages.calculators.items.witwenrente.title, [
            {
              label: fields.deceasedMonthlyPension,
              value: format.currency(inputs.deceasedMonthlyPension),
            },
            ...metrics.slice(0, 1),
          ]),
        }
      : null

  return (
    <CalculatorPageLayout
      calculatorId="witwenrente"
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
