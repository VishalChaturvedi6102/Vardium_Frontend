import { CalculatorFieldList } from '@/features/calculators/components/CalculatorFieldList'
import { CalculatorPageLayout } from '@/features/calculators/components/CalculatorPageLayout'
import { GrossNetModeSwitch } from '@/features/calculators/components/GrossNetModeSwitch'
import { calculatePartTime } from '@/features/calculators/engine/partTime'
import { useCalculatorForm } from '@/features/calculators/hooks/useCalculatorForm'
import { buildLeadMessage } from '@/features/calculators/lib/buildLeadMessage'
import {
  defaultEmployeeValues,
  employeeDetailFieldDefinitions,
  formatAmountWithPeriod,
  grossAmountFieldDefinition,
  periodFieldDefinition,
  toGrossToNetInput,
} from '@/features/calculators/lib/employeeInputs'
import {
  partTimeSchema,
  type PartTimeFormValues,
} from '@/features/calculators/schemas/taxCalculatorSchemas'
import type {
  CalculatorFieldDefinition,
  ResultMetric,
} from '@/features/calculators/types'
import { useFormatters } from '@/hooks/useFormatters'
import { useI18n } from '@/i18n/useI18n'

const defaultPartTimeValues: PartTimeFormValues = {
  ...defaultEmployeeValues,
  currentWeeklyHours: 40,
  newWeeklyHours: 30,
}

const fieldDefinitions: CalculatorFieldDefinition<keyof PartTimeFormValues>[] = [
  periodFieldDefinition,
  grossAmountFieldDefinition,
  { kind: 'number', name: 'currentWeeklyHours', unit: 'hours' },
  { kind: 'number', name: 'newWeeklyHours', unit: 'hours' },
  ...employeeDetailFieldDefinitions,
]

export function PartTimeMode() {
  const { messages } = useI18n()
  const { calculatorPages } = messages
  const { fields, hints, results, note } = calculatorPages['brutto-netto'].partTime
  const format = useFormatters()
  const form = useCalculatorForm(partTimeSchema, defaultPartTimeValues)
  const { inputs } = form

  const result =
    inputs &&
    calculatePartTime({
      ...toGrossToNetInput(inputs),
      currentWeeklyHours: inputs.currentWeeklyHours,
      newWeeklyHours: inputs.newWeeklyHours,
    })
  const metrics: ResultMetric[] | null = result && [
    {
      id: 'netDifference',
      label: results.netDifference,
      value: format.currency(result.netDifference, 2),
      isPrimary: true,
    },
    {
      id: 'currentNet',
      label: results.currentNet,
      value: format.currency(result.current.monthlyNet, 2),
    },
    {
      id: 'changedNet',
      label: results.changedNet,
      value: format.currency(result.changed.monthlyNet, 2),
    },
    {
      id: 'changedGross',
      label: results.changedGross,
      value: format.currency(result.changed.monthlyGross, 2),
    },
    {
      id: 'grossDifference',
      label: results.grossDifference,
      value: format.currency(result.grossDifference, 2),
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
            {
              label: fields.newWeeklyHours,
              value: `${inputs.currentWeeklyHours} → ${inputs.newWeeklyHours}`,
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
          definitions={fieldDefinitions}
          labels={fields}
          hints={hints}
          form={form}
        />
      }
    />
  )
}
