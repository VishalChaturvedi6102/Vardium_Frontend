import { CalculatorFieldList } from '@/features/calculators/components/CalculatorFieldList'
import { CalculatorPageLayout } from '@/features/calculators/components/CalculatorPageLayout'
import { calculatePensionPoints } from '@/features/calculators/engine/pensionPoints'
import { useCalculatorForm } from '@/features/calculators/hooks/useCalculatorForm'
import { buildLeadMessage } from '@/features/calculators/lib/buildLeadMessage'
import {
  pensionPointsSchema,
  type PensionPointsFormValues,
} from '@/features/calculators/schemas/retirementSchemas'
import type {
  CalculatorFieldDefinition,
  ResultMetric,
} from '@/features/calculators/types'
import { useFormatters } from '@/hooks/useFormatters'
import { useI18n } from '@/i18n/useI18n'

const defaultPensionPointsValues: PensionPointsFormValues = {
  annualGross: 45_000,
  years: 10,
}

const fieldDefinitions: CalculatorFieldDefinition<keyof PensionPointsFormValues>[] = [
  { kind: 'number', name: 'annualGross', unit: 'euro' },
  { kind: 'number', name: 'years', unit: 'years' },
]

export function PensionPointsCalculator() {
  const { messages } = useI18n()
  const { fields, results, note } = messages.calculatorPages.rentenpunkte
  const format = useFormatters()
  const form = useCalculatorForm(pensionPointsSchema, defaultPensionPointsValues)
  const { inputs } = form

  const result = inputs && calculatePensionPoints(inputs)
  const metrics: ResultMetric[] | null = result && [
    {
      id: 'monthlyPension',
      label: results.monthlyPension,
      value: format.currency(result.monthlyPension, 2),
      isPrimary: true,
    },
    {
      id: 'totalPoints',
      label: results.totalPoints,
      value: format.number(result.totalPoints, 4),
    },
    {
      id: 'pointsPerYear',
      label: results.pointsPerYear,
      value: format.number(result.pointsPerYear, 4),
    },
  ]

  const lead =
    inputs && metrics
      ? {
          consultationTopic: 'retirement-provision',
          message: buildLeadMessage(messages.calculators.items.rentenpunkte.title, [
            { label: fields.annualGross, value: format.currency(inputs.annualGross) },
            ...metrics.slice(0, 2),
          ]),
        }
      : null

  return (
    <CalculatorPageLayout
      calculatorId="rentenpunkte"
      calculation={form.calculation}
      metrics={metrics}
      lead={lead}
      note={note}
      fields={
        <CalculatorFieldList definitions={fieldDefinitions} labels={fields} form={form} />
      }
    />
  )
}
