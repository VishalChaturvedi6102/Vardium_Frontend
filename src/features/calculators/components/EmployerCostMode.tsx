import { CalculatorFieldList } from '@/features/calculators/components/CalculatorFieldList'
import { CalculatorPageLayout } from '@/features/calculators/components/CalculatorPageLayout'
import { GrossNetModeSwitch } from '@/features/calculators/components/GrossNetModeSwitch'
import { calculateEmployerCost } from '@/features/calculators/engine/employerCost'
import { calculateGrossToNet } from '@/features/calculators/engine/grossToNet'
import { useCalculatorForm } from '@/features/calculators/hooks/useCalculatorForm'
import { buildEmployerCostMetrics } from '@/features/calculators/lib/buildEmployerCostMetrics'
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

export function EmployerCostMode() {
  const { messages } = useI18n()
  const { calculatorPages } = messages
  const { fields, hints, results, note } = calculatorPages['brutto-netto'].employerCost
  const format = useFormatters()
  const form = useCalculatorForm(grossToNetSchema, defaultEmployeeValues)
  const { inputs } = form

  const input = inputs && toGrossToNetInput(inputs)
  const employerCost = input && calculateEmployerCost(input)
  const metrics: ResultMetric[] | null = employerCost && [
    {
      id: 'totalEmployerCost',
      label: results.totalEmployerCost,
      value: format.currency(employerCost.totalEmployerCost, 2),
      isPrimary: true,
    },
    {
      id: 'annualEmployerCost',
      label: results.annualEmployerCost,
      value: format.currency(employerCost.totalEmployerCost * MONTHS_PER_YEAR, 2),
    },
    {
      id: 'monthlyGross',
      label: results.monthlyGross,
      value: format.currency(input.monthlyGross, 2),
    },
    {
      id: 'totalSocialSecurity',
      label: results.totalSocialSecurity,
      value: format.currency(employerCost.totalSocialSecurity, 2),
    },
    ...buildEmployerCostMetrics(employerCost, results, format.currency),
    {
      id: 'monthlyNet',
      label: results.monthlyNet,
      value: format.currency(calculateGrossToNet(input).monthlyNet, 2),
    },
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
