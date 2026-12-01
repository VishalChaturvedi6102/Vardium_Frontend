import { CalculatorFieldList } from '@/features/calculators/components/CalculatorFieldList'
import { CalculatorPageLayout } from '@/features/calculators/components/CalculatorPageLayout'
import { calculateParentalAllowance } from '@/features/calculators/engine/parentalAllowance'
import type { TaxClass } from '@/features/calculators/engine/taxClass'
import { useCalculatorForm } from '@/features/calculators/hooks/useCalculatorForm'
import { buildLeadMessage } from '@/features/calculators/lib/buildLeadMessage'
import {
  parentalAllowanceSchema,
  type ParentalAllowanceFormValues,
} from '@/features/calculators/schemas/benefitSchemas'
import type {
  CalculatorFieldDefinition,
  ResultMetric,
} from '@/features/calculators/types'
import { useFormatters } from '@/hooks/useFormatters'
import { useI18n } from '@/i18n/useI18n'

const defaultParentalAllowanceValues: ParentalAllowanceFormValues = {
  monthlyGross: 3000,
  taxClass: '1',
  hasChurchTax: false,
  siblingsUnder3: 0,
  siblingsUnder6: 0,
  additionalBornChildren: 0,
}

const fieldDefinitions: CalculatorFieldDefinition<keyof ParentalAllowanceFormValues>[] = [
  { kind: 'number', name: 'monthlyGross', unit: 'euro' },
  { kind: 'select', name: 'taxClass', optionGroup: 'taxClass' },
  { kind: 'checkbox', name: 'hasChurchTax' },
  { kind: 'number', name: 'siblingsUnder3' },
  { kind: 'number', name: 'siblingsUnder6' },
  { kind: 'number', name: 'additionalBornChildren' },
]

export function ParentalAllowanceCalculator() {
  const { messages } = useI18n()
  const { fields, hints, results, note } = messages.calculatorPages.elterngeld
  const format = useFormatters()
  const form = useCalculatorForm(parentalAllowanceSchema, defaultParentalAllowanceValues)
  const { inputs } = form

  const result =
    inputs &&
    calculateParentalAllowance({
      ...inputs,
      taxClass: Number(inputs.taxClass) as TaxClass,
    })
  const metrics: ResultMetric[] | null = result && [
    {
      id: 'monthlyAmount',
      label: results.monthlyAmount,
      value: format.currency(result.monthlyAmount, 2),
      isPrimary: true,
    },
    {
      id: 'plusAmount',
      label: results.plusAmount,
      value: format.currency(result.plusAmount, 2),
    },
    {
      id: 'netIncome',
      label: results.netIncome,
      value: format.currency(result.netIncome, 2),
    },
    {
      id: 'replacementRate',
      label: results.replacementRate,
      value: format.percent(result.replacementRate * 100, 1),
    },
    ...(result.siblingBonus > 0
      ? [
          {
            id: 'siblingBonus',
            label: results.siblingBonus,
            value: format.currency(result.siblingBonus, 2),
          },
        ]
      : []),
    ...(result.multipleBirthSurcharge > 0
      ? [
          {
            id: 'multipleBirthSurcharge',
            label: results.multipleBirthSurcharge,
            value: format.currency(result.multipleBirthSurcharge, 2),
          },
        ]
      : []),
  ]

  const lead =
    inputs && metrics
      ? {
          consultationTopic: 'other',
          message: buildLeadMessage(messages.calculators.items.elterngeld.title, [
            { label: fields.monthlyGross, value: format.currency(inputs.monthlyGross) },
            ...metrics.slice(0, 2),
          ]),
        }
      : null

  return (
    <CalculatorPageLayout
      calculatorId="elterngeld"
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
