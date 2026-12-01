import { CalculatorFieldList } from '@/features/calculators/components/CalculatorFieldList'
import { CalculatorPageLayout } from '@/features/calculators/components/CalculatorPageLayout'
import { GrossNetModeSwitch } from '@/features/calculators/components/GrossNetModeSwitch'
import { calculateNetToGross } from '@/features/calculators/engine/netToGross'
import { useCalculatorForm } from '@/features/calculators/hooks/useCalculatorForm'
import { buildDeductionMetrics } from '@/features/calculators/lib/buildDeductionMetrics'
import { buildLeadMessage } from '@/features/calculators/lib/buildLeadMessage'
import {
  defaultEmployeeDetailValues,
  employeeDetailFieldDefinitions,
  formatAmountWithPeriod,
  periodFieldDefinition,
  toEmployeeInput,
} from '@/features/calculators/lib/employeeInputs'
import { MONTHS_PER_YEAR, toMonthlyAmount } from '@/features/calculators/lib/grossPeriod'
import {
  netToGrossSchema,
  type NetToGrossFormValues,
} from '@/features/calculators/schemas/taxCalculatorSchemas'
import type {
  CalculatorFieldDefinition,
  ResultMetric,
} from '@/features/calculators/types'
import { useFormatters } from '@/hooks/useFormatters'
import { useI18n } from '@/i18n/useI18n'

const defaultNetToGrossValues: NetToGrossFormValues = {
  period: 'month',
  netAmount: 2600,
  ...defaultEmployeeDetailValues,
}

const fieldDefinitions: CalculatorFieldDefinition<keyof NetToGrossFormValues>[] = [
  periodFieldDefinition,
  { kind: 'number', name: 'netAmount', unit: 'euro' },
  ...employeeDetailFieldDefinitions,
]

export function NetToGrossMode() {
  const { messages } = useI18n()
  const { calculatorPages } = messages
  const { fields, hints, results, note, notReachable } =
    calculatorPages['brutto-netto'].netToGross
  const format = useFormatters()
  const form = useCalculatorForm(netToGrossSchema, defaultNetToGrossValues)
  const { inputs } = form

  const result =
    inputs &&
    calculateNetToGross({
      ...toEmployeeInput(inputs),
      monthlyNet: toMonthlyAmount(inputs.netAmount, inputs.period),
    })
  const metrics: ResultMetric[] | null = result && [
    {
      id: 'monthlyGross',
      label: results.monthlyGross,
      value: format.currency(result.monthlyGross, 2),
      isPrimary: true,
    },
    {
      id: 'annualGross',
      label: results.annualGross,
      value: format.currency(result.monthlyGross * MONTHS_PER_YEAR, 2),
    },
    {
      id: 'monthlyNet',
      label: results.monthlyNet,
      value: format.currency(result.monthlyNet, 2),
    },
    ...buildDeductionMetrics(result, results, format.currency),
  ]

  const lead =
    inputs && metrics
      ? {
          consultationTopic: 'other',
          message: buildLeadMessage(messages.calculators.items['brutto-netto'].title, [
            {
              label: fields.netAmount,
              value: formatAmountWithPeriod(
                inputs.netAmount,
                inputs.period,
                format.currency,
                calculatorPages.options.period,
              ),
            },
            {
              label: fields.taxClass,
              value: calculatorPages.options.taxClass[inputs.taxClass],
            },
            ...metrics.slice(0, 1),
          ]),
        }
      : null

  return (
    <CalculatorPageLayout
      calculatorId="brutto-netto"
      calculation={form.calculation}
      metrics={metrics}
      lead={lead}
      note={note}
      emptyMessage={inputs ? notReachable : undefined}
      intro={<GrossNetModeSwitch />}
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
