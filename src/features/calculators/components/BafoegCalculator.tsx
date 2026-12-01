import { CalculatorFieldList } from '@/features/calculators/components/CalculatorFieldList'
import { CalculatorPageLayout } from '@/features/calculators/components/CalculatorPageLayout'
import { calculateBafoeg } from '@/features/calculators/engine/bafoeg'
import { useCalculatorForm } from '@/features/calculators/hooks/useCalculatorForm'
import { buildLeadMessage } from '@/features/calculators/lib/buildLeadMessage'
import {
  bafoegSchema,
  type BafoegFormValues,
} from '@/features/calculators/schemas/socialBenefitSchemas'
import type {
  CalculatorFieldDefinition,
  ResultMetric,
} from '@/features/calculators/types'
import { useFormatters } from '@/hooks/useFormatters'
import { useI18n } from '@/i18n/useI18n'

const defaultBafoegValues: BafoegFormValues = {
  studentAge: 22,
  livesWithParents: false,
  insurance: 'student',
  childrenUnder14: 0,
  parentsMarried: true,
  parentsAnnualIncome: 50_000,
  otherChildrenOfParents: 0,
  ownMonthlyGross: 0,
  assets: 0,
}

const fieldDefinitions: CalculatorFieldDefinition<keyof BafoegFormValues>[] = [
  { kind: 'number', name: 'studentAge', unit: 'years' },
  { kind: 'checkbox', name: 'livesWithParents' },
  { kind: 'select', name: 'insurance', optionGroup: 'bafoegInsurance' },
  { kind: 'number', name: 'childrenUnder14' },
  { kind: 'checkbox', name: 'parentsMarried' },
  { kind: 'number', name: 'parentsAnnualIncome', unit: 'euro' },
  { kind: 'number', name: 'otherChildrenOfParents' },
  { kind: 'number', name: 'ownMonthlyGross', unit: 'euro' },
  { kind: 'number', name: 'assets', unit: 'euro' },
]

export function BafoegCalculator() {
  const { messages } = useI18n()
  const { fields, hints, results, note } = messages.calculatorPages.bafoeg
  const format = useFormatters()
  const form = useCalculatorForm(bafoegSchema, defaultBafoegValues)
  const { inputs } = form

  const result = inputs && calculateBafoeg(inputs)
  const metrics: ResultMetric[] | null = result && [
    {
      id: 'monthlyAmount',
      label: results.monthlyAmount,
      value: format.currency(result.monthlyAmount, 2),
      isPrimary: true,
    },
    { id: 'grant', label: results.grant, value: format.currency(result.grant, 2) },
    { id: 'loan', label: results.loan, value: format.currency(result.loan, 2) },
    { id: 'need', label: results.need, value: format.currency(result.need, 2) },
    {
      id: 'parentsOffset',
      label: results.parentsOffset,
      value: format.currency(result.parentsOffset, 2),
    },
    ...(result.ownIncomeOffset > 0
      ? [
          {
            id: 'ownIncomeOffset',
            label: results.ownIncomeOffset,
            value: format.currency(result.ownIncomeOffset, 2),
          },
        ]
      : []),
    ...(result.assetsOffset > 0
      ? [
          {
            id: 'assetsOffset',
            label: results.assetsOffset,
            value: format.currency(result.assetsOffset, 2),
          },
        ]
      : []),
    ...(result.childcareSupplement > 0
      ? [
          {
            id: 'childcareSupplement',
            label: results.childcareSupplement,
            value: format.currency(result.childcareSupplement, 2),
          },
        ]
      : []),
  ]

  const lead =
    inputs && metrics
      ? {
          consultationTopic: 'other',
          message: buildLeadMessage(messages.calculators.items.bafoeg.title, [
            {
              label: fields.parentsAnnualIncome,
              value: format.currency(inputs.parentsAnnualIncome),
            },
            ...metrics.slice(0, 1),
          ]),
        }
      : null

  return (
    <CalculatorPageLayout
      calculatorId="bafoeg"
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
