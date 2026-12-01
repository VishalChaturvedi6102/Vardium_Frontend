import { CalculatorFieldList } from '@/features/calculators/components/CalculatorFieldList'
import { CalculatorPageLayout } from '@/features/calculators/components/CalculatorPageLayout'
import { calculateTradeTax } from '@/features/calculators/engine/tradeTax'
import { useCalculatorForm } from '@/features/calculators/hooks/useCalculatorForm'
import { buildLeadMessage } from '@/features/calculators/lib/buildLeadMessage'
import {
  tradeTaxSchema,
  type TradeTaxFormValues,
} from '@/features/calculators/schemas/otherTaxSchemas'
import type {
  CalculatorFieldDefinition,
  ResultMetric,
} from '@/features/calculators/types'
import { useFormatters } from '@/hooks/useFormatters'
import { useI18n } from '@/i18n/useI18n'

const defaultTradeTaxValues: TradeTaxFormValues = {
  profit: 100_000,
  debtInterest: 0,
  movableRents: 0,
  immovableRents: 0,
  licenseFees: 0,
  reductions: 0,
  assessmentRate: 400,
  taxableIncome: 90_000,
  otherIncome: 0,
  isJointAssessment: false,
}

const fieldDefinitions: CalculatorFieldDefinition<keyof TradeTaxFormValues>[] = [
  { kind: 'number', name: 'profit', unit: 'euro' },
  { kind: 'number', name: 'debtInterest', unit: 'euro' },
  { kind: 'number', name: 'movableRents', unit: 'euro' },
  { kind: 'number', name: 'immovableRents', unit: 'euro' },
  { kind: 'number', name: 'licenseFees', unit: 'euro' },
  { kind: 'number', name: 'reductions', unit: 'euro' },
  { kind: 'number', name: 'assessmentRate', unit: 'percent' },
  { kind: 'number', name: 'taxableIncome', unit: 'euro' },
  { kind: 'number', name: 'otherIncome', unit: 'euro' },
  { kind: 'checkbox', name: 'isJointAssessment' },
]

export function TradeTaxCalculator() {
  const { messages } = useI18n()
  const { fields, hints, results, note } = messages.calculatorPages.gewerbesteuer
  const format = useFormatters()
  const form = useCalculatorForm(tradeTaxSchema, defaultTradeTaxValues)
  const { inputs } = form

  const result = inputs && calculateTradeTax(inputs)
  const metrics: ResultMetric[] | null = result && [
    {
      id: 'tradeTax',
      label: results.tradeTax,
      value: format.currency(result.tradeTax),
      isPrimary: true,
    },
    {
      id: 'incomeTaxCredit',
      label: results.incomeTaxCredit,
      value: format.currency(result.incomeTaxCredit),
    },
    {
      id: 'netBurden',
      label: results.netBurden,
      value: format.currency(result.netBurden),
    },
    {
      id: 'tradeIncome',
      label: results.tradeIncome,
      value: format.currency(result.tradeIncome),
    },
    ...(result.addBack > 0
      ? [
          {
            id: 'addBack',
            label: results.addBack,
            value: format.currency(result.addBack),
          },
        ]
      : []),
    {
      id: 'measureAmount',
      label: results.measureAmount,
      value: format.currency(result.measureAmount),
    },
    {
      id: 'tradeTaxRate',
      label: results.tradeTaxRate,
      value: format.percent(result.tradeTaxRatePercent, 1),
    },
  ]

  const lead =
    inputs && metrics
      ? {
          consultationTopic: 'other',
          message: buildLeadMessage(messages.calculators.items.gewerbesteuer.title, [
            { label: fields.profit, value: format.currency(inputs.profit) },
            ...metrics.slice(0, 3),
          ]),
        }
      : null

  return (
    <CalculatorPageLayout
      calculatorId="gewerbesteuer"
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
