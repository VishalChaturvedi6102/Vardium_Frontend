import { CalculatorFieldList } from '@/features/calculators/components/CalculatorFieldList'
import { CalculatorPageLayout } from '@/features/calculators/components/CalculatorPageLayout'
import {
  calculateInheritanceTax,
  type AcquisitionType,
} from '@/features/calculators/engine/inheritanceTax'
import { useCalculatorForm } from '@/features/calculators/hooks/useCalculatorForm'
import { buildLeadMessage } from '@/features/calculators/lib/buildLeadMessage'
import {
  acquisitionTaxSchema,
  type AcquisitionTaxFormValues,
} from '@/features/calculators/schemas/otherTaxSchemas'
import type {
  CalculatorFieldDefinition,
  ResultMetric,
} from '@/features/calculators/types'
import type { FinanceCalculatorId } from '@/types/calculator'
import { useFormatters } from '@/hooks/useFormatters'
import { useI18n } from '@/i18n/useI18n'

type FieldName = keyof AcquisitionTaxFormValues

const defaultAcquisitionValues: AcquisitionTaxFormValues = {
  relationship: 'child',
  assetValue: 500_000,
  debts: 0,
  householdGoodsValue: 0,
  familyHomeValue: 0,
  familyHomeAreaSqm: 150,
  isFamilyHomeKept: false,
  previousAcquisitions: 0,
  heirAge: 30,
  spousePensionCapital: 0,
}

const isSpouse = { field: 'relationship', equals: 'spouse' } as const
const isChild = { field: 'relationship', equals: 'child' } as const

const commonFields: CalculatorFieldDefinition<FieldName>[] = [
  { kind: 'select', name: 'relationship', optionGroup: 'inheritanceRelationship' },
  { kind: 'number', name: 'assetValue', unit: 'euro' },
  { kind: 'number', name: 'debts', unit: 'euro' },
  { kind: 'number', name: 'householdGoodsValue', unit: 'euro' },
]

// Only inheritance: age and survivor pensions change the allowance, the home must be kept
const inheritanceFields: CalculatorFieldDefinition<FieldName>[] = [
  ...commonFields,
  { kind: 'number', name: 'familyHomeValue', unit: 'euro' },
  { kind: 'checkbox', name: 'isFamilyHomeKept' },
  { kind: 'number', name: 'familyHomeAreaSqm', visibleWhen: isChild },
  { kind: 'number', name: 'heirAge', unit: 'years', visibleWhen: isChild },
  { kind: 'number', name: 'spousePensionCapital', unit: 'euro', visibleWhen: isSpouse },
  { kind: 'number', name: 'previousAcquisitions', unit: 'euro' },
]

// Gift: only gifts between spouses can be exempt as a family home
const giftFields: CalculatorFieldDefinition<FieldName>[] = [
  ...commonFields,
  { kind: 'number', name: 'familyHomeValue', unit: 'euro', visibleWhen: isSpouse },
  { kind: 'number', name: 'previousAcquisitions', unit: 'euro' },
]

type AcquisitionTaxCalculatorProps = {
  calculatorId: FinanceCalculatorId
  type: AcquisitionType
}

export function AcquisitionTaxCalculator({
  calculatorId,
  type,
}: AcquisitionTaxCalculatorProps) {
  const { messages } = useI18n()
  const pages = messages.calculatorPages
  const { fields, hints, results, note } =
    type === 'inheritance' ? pages.erbschaftsteuer : pages.schenkungsteuer
  const format = useFormatters()
  const form = useCalculatorForm(acquisitionTaxSchema, defaultAcquisitionValues)
  const { inputs } = form

  const result = inputs && calculateInheritanceTax({ ...inputs, type })
  const metrics: ResultMetric[] | null = result && [
    {
      id: 'tax',
      label: results.tax,
      value: format.currency(result.tax),
      isPrimary: true,
    },
    { id: 'taxClass', label: results.taxClass, value: result.taxClass },
    {
      id: 'allowance',
      label: results.allowance,
      value: format.currency(result.allowance),
    },
    ...(result.exemptAmount > 0
      ? [
          {
            id: 'exemptAmount',
            label: results.exemptAmount,
            value: format.currency(result.exemptAmount),
          },
        ]
      : []),
    {
      id: 'taxableAmount',
      label: results.taxableAmount,
      value: format.currency(result.taxableAmount),
    },
    {
      id: 'taxRate',
      label: results.taxRate,
      value: format.percent(result.taxRatePercent, 1),
    },
    {
      id: 'amountAfterTax',
      label: results.amountAfterTax,
      value: format.currency(result.amountAfterTax),
    },
  ]

  const lead =
    inputs && metrics
      ? {
          consultationTopic: 'other',
          message: buildLeadMessage(messages.calculators.items[calculatorId].title, [
            { label: fields.assetValue, value: format.currency(inputs.assetValue) },
            ...metrics.slice(0, 2),
          ]),
        }
      : null

  return (
    <CalculatorPageLayout
      calculatorId={calculatorId}
      calculation={form.calculation}
      metrics={metrics}
      lead={lead}
      note={note}
      fields={
        <CalculatorFieldList
          definitions={type === 'inheritance' ? inheritanceFields : giftFields}
          labels={fields}
          hints={hints}
          form={form}
        />
      }
    />
  )
}
