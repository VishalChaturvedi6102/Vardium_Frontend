import { CalculatorFieldList } from '@/features/calculators/components/CalculatorFieldList'
import { CalculatorPageLayout } from '@/features/calculators/components/CalculatorPageLayout'
import { GrossNetModeSwitch } from '@/features/calculators/components/GrossNetModeSwitch'
import { calculateCompanyCarBenefit } from '@/features/calculators/engine/companyCarBenefit'
import { useCalculatorForm } from '@/features/calculators/hooks/useCalculatorForm'
import { buildLeadMessage } from '@/features/calculators/lib/buildLeadMessage'
import {
  companyCarSchema,
  type CompanyCarFormValues,
} from '@/features/calculators/schemas/taxCalculatorSchemas'
import type {
  CalculatorFieldDefinition,
  ResultMetric,
} from '@/features/calculators/types'
import { useFormatters } from '@/hooks/useFormatters'
import { useI18n } from '@/i18n/useI18n'

const defaultCompanyCarValues: CompanyCarFormValues = {
  listPrice: 50_000,
  carType: 'combustion',
  oneWayCommuteKm: 15,
  monthlyOwnContribution: 0,
}

const fieldDefinitions: CalculatorFieldDefinition<keyof CompanyCarFormValues>[] = [
  { kind: 'number', name: 'listPrice', unit: 'euro' },
  { kind: 'select', name: 'carType', optionGroup: 'carType' },
  { kind: 'number', name: 'oneWayCommuteKm', unit: 'kilometers' },
  { kind: 'number', name: 'monthlyOwnContribution', unit: 'euro' },
]

export function CompanyCarMode() {
  const { messages } = useI18n()
  const { fields, hints, results, note } =
    messages.calculatorPages['brutto-netto'].companyCar
  const format = useFormatters()
  const form = useCalculatorForm(companyCarSchema, defaultCompanyCarValues)
  const { inputs } = form

  const result = inputs && calculateCompanyCarBenefit(inputs)
  const metrics: ResultMetric[] | null = result && [
    {
      id: 'monthlyBenefit',
      label: results.monthlyBenefit,
      value: format.currency(result.monthlyBenefit, 2),
      isPrimary: true,
    },
    {
      id: 'annualBenefit',
      label: results.annualBenefit,
      value: format.currency(result.annualBenefit, 2),
    },
    {
      id: 'privateUseBenefit',
      label: results.privateUseBenefit,
      value: format.currency(result.privateUseBenefit, 2),
    },
    {
      id: 'commuteBenefit',
      label: results.commuteBenefit,
      value: format.currency(result.commuteBenefit, 2),
    },
  ]

  const lead =
    inputs && metrics
      ? {
          consultationTopic: 'other',
          message: buildLeadMessage(messages.calculators.items['brutto-netto'].title, [
            { label: fields.listPrice, value: format.currency(inputs.listPrice) },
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
