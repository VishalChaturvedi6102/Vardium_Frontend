import { CalculatorFieldList } from '@/features/calculators/components/CalculatorFieldList'
import { CalculatorPageLayout } from '@/features/calculators/components/CalculatorPageLayout'
import { GrossNetModeSwitch } from '@/features/calculators/components/GrossNetModeSwitch'
import { calculateGrossToNet } from '@/features/calculators/engine/grossToNet'
import { useCalculatorForm } from '@/features/calculators/hooks/useCalculatorForm'
import { buildDeductionMetrics } from '@/features/calculators/lib/buildDeductionMetrics'
import { buildLeadMessage } from '@/features/calculators/lib/buildLeadMessage'
import {
  defaultEmployeeValues,
  employeeFieldDefinitions,
  formatAmountWithPeriod,
  toGrossToNetInput,
} from '@/features/calculators/lib/employeeInputs'
import { MONTHS_PER_YEAR } from '@/features/calculators/lib/grossPeriod'
import { grossToNetSchema } from '@/features/calculators/schemas/taxCalculatorSchemas'
import type { ResultMetric } from '@/features/calculators/types'
import { useFormatters } from '@/hooks/useFormatters'
import { useI18n } from '@/i18n/useI18n'

export function GrossToNetMode() {
  const { messages } = useI18n()
  const { calculatorPages } = messages
  const { fields, hints, results, note } = calculatorPages['brutto-netto']
  const format = useFormatters()
  const form = useCalculatorForm(grossToNetSchema, defaultEmployeeValues)
  const { inputs } = form

  const result = inputs && calculateGrossToNet(toGrossToNetInput(inputs))
  const metrics: ResultMetric[] | null = result && [
    {
      id: 'monthlyNet',
      label: results.monthlyNet,
      value: format.currency(result.monthlyNet, 2),
      isPrimary: true,
    },
    {
      id: 'annualNet',
      label: results.annualNet,
      value: format.currency(result.monthlyNet * MONTHS_PER_YEAR, 2),
    },
    {
      id: 'monthlyGross',
      label: results.monthlyGross,
      value: format.currency(result.monthlyGross, 2),
    },
    ...buildDeductionMetrics(result, results, format.currency),
  ]

  const lead =
    inputs && metrics
      ? {
          consultationTopic: 'other',
          message: buildLeadMessage(messages.calculators.items['brutto-netto'].title, [
            {
              label: fields.grossAmount,
              value: formatAmountWithPeriod(
                inputs.grossAmount,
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
      intro={<GrossNetModeSwitch />}
      fields={
        <CalculatorFieldList
          definitions={employeeFieldDefinitions}
          labels={fields}
          hints={hints}
          form={form}
        />
      }
    />
  )
}
