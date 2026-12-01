import { CalculatorFieldList } from '@/features/calculators/components/CalculatorFieldList'
import { CalculatorPageLayout } from '@/features/calculators/components/CalculatorPageLayout'
import { calculateBafoegRepayment } from '@/features/calculators/engine/bafoegRepayment'
import { useCalculatorForm } from '@/features/calculators/hooks/useCalculatorForm'
import { buildLeadMessage } from '@/features/calculators/lib/buildLeadMessage'
import {
  bafoegRepaymentSchema,
  type BafoegRepaymentFormValues,
} from '@/features/calculators/schemas/socialBenefitSchemas'
import type {
  CalculatorFieldDefinition,
  ResultMetric,
} from '@/features/calculators/types'
import { useFormatters } from '@/hooks/useFormatters'
import { useI18n } from '@/i18n/useI18n'
import { CURRENT_YEAR } from '@/lib/currentYear'

const defaultBafoegRepaymentValues: BafoegRepaymentFormValues = {
  loanAmount: 10_000,
  monthlyInstalment: 130,
  studyEndYear: CURRENT_YEAR + 3,
  earlyRepaymentAmount: 0,
}

const fieldDefinitions: CalculatorFieldDefinition<keyof BafoegRepaymentFormValues>[] = [
  { kind: 'number', name: 'loanAmount', unit: 'euro' },
  { kind: 'number', name: 'monthlyInstalment', unit: 'euro' },
  { kind: 'number', name: 'studyEndYear' },
  { kind: 'number', name: 'earlyRepaymentAmount', unit: 'euro' },
]

export function BafoegRepaymentCalculator() {
  const { messages } = useI18n()
  const { fields, hints, results, note } = messages.calculatorPages['bafoeg-rueckzahlung']
  const format = useFormatters()
  const form = useCalculatorForm(bafoegRepaymentSchema, defaultBafoegRepaymentValues)
  const { inputs } = form

  const result = inputs && calculateBafoegRepayment(inputs)
  const metrics: ResultMetric[] | null = result && [
    {
      id: 'repayableAmount',
      label: results.repayableAmount,
      value: format.currency(result.repayableAmount, 2),
      isPrimary: true,
    },
    {
      id: 'instalments',
      label: results.instalments,
      value: format.number(result.instalments, 0),
    },
    {
      id: 'lastInstalment',
      label: results.lastInstalment,
      value: format.currency(result.lastInstalment, 2),
    },
    {
      id: 'repaymentPeriod',
      label: results.repaymentPeriod,
      value: `${result.firstYear} – ${result.lastYear}`,
    },
    {
      id: 'waivedAmount',
      label: results.waivedAmount,
      value: format.currency(result.waivedAmount, 2),
    },
    ...(result.earlySaving > 0
      ? [
          {
            id: 'earlyPaymentAmount',
            label: results.earlyPaymentAmount,
            value: format.currency(result.earlyPaymentAmount, 2),
          },
          {
            id: 'earlySaving',
            label: results.earlySaving,
            value: `${format.currency(result.earlySaving, 2)} (${format.percent(result.earlyDiscountPercent, 1)})`,
          },
        ]
      : []),
  ]

  const lead =
    inputs && metrics
      ? {
          consultationTopic: 'other',
          message: buildLeadMessage(
            messages.calculators.items['bafoeg-rueckzahlung'].title,
            [
              { label: fields.loanAmount, value: format.currency(inputs.loanAmount) },
              ...metrics.slice(0, 2),
            ],
          ),
        }
      : null

  return (
    <CalculatorPageLayout
      calculatorId="bafoeg-rueckzahlung"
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
