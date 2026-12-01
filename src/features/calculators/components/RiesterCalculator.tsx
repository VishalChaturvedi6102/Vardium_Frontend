import { CalculatorFieldList } from '@/features/calculators/components/CalculatorFieldList'
import { CalculatorPageLayout } from '@/features/calculators/components/CalculatorPageLayout'
import { calculateRiester } from '@/features/calculators/engine/riester'
import { useCalculatorForm } from '@/features/calculators/hooks/useCalculatorForm'
import { buildLeadMessage } from '@/features/calculators/lib/buildLeadMessage'
import {
  riesterSchema,
  type RiesterFormValues,
} from '@/features/calculators/schemas/retirementSchemas'
import type {
  CalculatorFieldDefinition,
  ResultMetric,
} from '@/features/calculators/types'
import { useFormatters } from '@/hooks/useFormatters'
import { useI18n } from '@/i18n/useI18n'

const defaultRiesterValues: RiesterFormValues = {
  annualGross: 40_000,
  childrenBorn2007OrEarlier: 0,
  childrenBorn2008OrLater: 0,
}

const fieldDefinitions: CalculatorFieldDefinition<keyof RiesterFormValues>[] = [
  { kind: 'number', name: 'annualGross', unit: 'euro' },
  { kind: 'number', name: 'childrenBorn2007OrEarlier' },
  { kind: 'number', name: 'childrenBorn2008OrLater' },
]

export function RiesterCalculator() {
  const { messages } = useI18n()
  const { fields, hints, results, note } = messages.calculatorPages['riester-rente']
  const format = useFormatters()
  const form = useCalculatorForm(riesterSchema, defaultRiesterValues)
  const { inputs } = form

  const result =
    inputs &&
    calculateRiester({
      annualGross: inputs.annualGross,
      childrenBorn2007OrEarlier: inputs.childrenBorn2007OrEarlier,
      childrenBorn2008OrLater: inputs.childrenBorn2008OrLater,
    })
  const metrics: ResultMetric[] | null = result && [
    {
      id: 'ownContribution',
      label: results.ownContribution,
      value: format.currency(result.ownContribution, 2),
      isPrimary: true,
    },
    {
      id: 'allowances',
      label: results.allowances,
      value: format.currency(result.allowances, 2),
    },
    {
      id: 'totalContribution',
      label: results.totalContribution,
      value: format.currency(result.totalContribution, 2),
    },
    {
      id: 'additionalTaxBenefit',
      label: results.additionalTaxBenefit,
      value: format.currency(result.additionalTaxBenefit, 2),
    },
    { id: 'netCost', label: results.netCost, value: format.currency(result.netCost, 2) },
  ]

  const lead =
    inputs && metrics
      ? {
          consultationTopic: 'retirement-provision',
          message: buildLeadMessage(messages.calculators.items['riester-rente'].title, [
            { label: fields.annualGross, value: format.currency(inputs.annualGross) },
            ...metrics.slice(0, 1),
          ]),
        }
      : null

  return (
    <CalculatorPageLayout
      calculatorId="riester-rente"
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
