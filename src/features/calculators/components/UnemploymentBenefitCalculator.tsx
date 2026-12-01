import { CalculatorFieldList } from '@/features/calculators/components/CalculatorFieldList'
import { CalculatorPageLayout } from '@/features/calculators/components/CalculatorPageLayout'
import type { TaxClass } from '@/features/calculators/engine/taxClass'
import { calculateUnemploymentBenefit } from '@/features/calculators/engine/unemploymentBenefit'
import { useCalculatorForm } from '@/features/calculators/hooks/useCalculatorForm'
import { buildLeadMessage } from '@/features/calculators/lib/buildLeadMessage'
import {
  unemploymentBenefitSchema,
  type UnemploymentBenefitFormValues,
} from '@/features/calculators/schemas/benefitSchemas'
import type {
  CalculatorFieldDefinition,
  ResultMetric,
} from '@/features/calculators/types'
import { useFormatters } from '@/hooks/useFormatters'
import { useI18n } from '@/i18n/useI18n'

const defaultUnemploymentBenefitValues: UnemploymentBenefitFormValues = {
  monthlyGross: 3000,
  taxClass: '1',
  hasChild: false,
  age: 35,
  insuredMonths: 24,
}

const fieldDefinitions: CalculatorFieldDefinition<keyof UnemploymentBenefitFormValues>[] =
  [
    { kind: 'number', name: 'monthlyGross', unit: 'euro' },
    { kind: 'select', name: 'taxClass', optionGroup: 'taxClass' },
    { kind: 'checkbox', name: 'hasChild' },
    { kind: 'number', name: 'age', unit: 'years' },
    { kind: 'number', name: 'insuredMonths', unit: 'months' },
  ]

export function UnemploymentBenefitCalculator() {
  const { messages } = useI18n()
  const { units } = messages.calculatorPages
  const { fields, hints, results, notEntitled, note } =
    messages.calculatorPages.arbeitslosengeld
  const format = useFormatters()
  const form = useCalculatorForm(
    unemploymentBenefitSchema,
    defaultUnemploymentBenefitValues,
  )
  const { inputs } = form

  const result =
    inputs &&
    calculateUnemploymentBenefit({
      ...inputs,
      taxClass: Number(inputs.taxClass) as TaxClass,
    })
  const metrics: ResultMetric[] | null = result?.isEntitled
    ? [
        {
          id: 'monthlyAmount',
          label: results.monthlyAmount,
          value: format.currency(result.monthlyAmount, 2),
          isPrimary: true,
        },
        {
          id: 'durationMonths',
          label: results.durationMonths,
          value: `${result.durationMonths} ${units.months}`,
        },
        {
          id: 'totalAmount',
          label: results.totalAmount,
          value: format.currency(result.totalAmount),
        },
        {
          id: 'dailyAmount',
          label: results.dailyAmount,
          value: format.currency(result.dailyAmount, 2),
        },
        {
          id: 'netPay',
          label: results.netPay,
          value: format.currency(result.netPay, 2),
        },
      ]
    : null

  const lead =
    inputs && metrics
      ? {
          consultationTopic: 'other',
          message: buildLeadMessage(messages.calculators.items.arbeitslosengeld.title, [
            { label: fields.monthlyGross, value: format.currency(inputs.monthlyGross) },
            ...metrics.slice(0, 2),
          ]),
        }
      : null

  return (
    <CalculatorPageLayout
      calculatorId="arbeitslosengeld"
      calculation={form.calculation}
      metrics={metrics}
      lead={lead}
      note={note}
      emptyMessage={result && !result.isEntitled ? notEntitled : undefined}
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
