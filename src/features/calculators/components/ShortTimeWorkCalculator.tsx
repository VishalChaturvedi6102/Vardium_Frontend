import { CalculatorFieldList } from '@/features/calculators/components/CalculatorFieldList'
import { CalculatorPageLayout } from '@/features/calculators/components/CalculatorPageLayout'
import { calculateShortTimeWorkAllowance } from '@/features/calculators/engine/shortTimeWorkAllowance'
import type { TaxClass } from '@/features/calculators/engine/taxClass'
import { useCalculatorForm } from '@/features/calculators/hooks/useCalculatorForm'
import { buildLeadMessage } from '@/features/calculators/lib/buildLeadMessage'
import {
  shortTimeWorkSchema,
  type ShortTimeWorkFormValues,
} from '@/features/calculators/schemas/benefitSchemas'
import type {
  CalculatorFieldDefinition,
  ResultMetric,
} from '@/features/calculators/types'
import { useFormatters } from '@/hooks/useFormatters'
import { useI18n } from '@/i18n/useI18n'

const defaultShortTimeWorkValues: ShortTimeWorkFormValues = {
  targetGross: 3500,
  actualGross: 2000,
  taxClass: '1',
  hasChild: false,
}

const fieldDefinitions: CalculatorFieldDefinition<keyof ShortTimeWorkFormValues>[] = [
  { kind: 'number', name: 'targetGross', unit: 'euro' },
  { kind: 'number', name: 'actualGross', unit: 'euro' },
  { kind: 'select', name: 'taxClass', optionGroup: 'taxClass' },
  { kind: 'checkbox', name: 'hasChild' },
]

export function ShortTimeWorkCalculator() {
  const { messages } = useI18n()
  const { fields, results, note } = messages.calculatorPages.kurzarbeitergeld
  const format = useFormatters()
  const form = useCalculatorForm(shortTimeWorkSchema, defaultShortTimeWorkValues)
  const { inputs } = form

  const result =
    inputs &&
    calculateShortTimeWorkAllowance({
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
      id: 'netDifference',
      label: results.netDifference,
      value: format.currency(result.netDifference, 2),
    },
    {
      id: 'targetNetPay',
      label: results.targetNetPay,
      value: format.currency(result.targetNetPay, 2),
    },
    {
      id: 'actualNetPay',
      label: results.actualNetPay,
      value: format.currency(result.actualNetPay, 2),
    },
  ]

  const lead =
    inputs && metrics
      ? {
          consultationTopic: 'other',
          message: buildLeadMessage(messages.calculators.items.kurzarbeitergeld.title, [
            { label: fields.targetGross, value: format.currency(inputs.targetGross) },
            { label: fields.actualGross, value: format.currency(inputs.actualGross) },
            ...metrics.slice(0, 1),
          ]),
        }
      : null

  return (
    <CalculatorPageLayout
      calculatorId="kurzarbeitergeld"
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
