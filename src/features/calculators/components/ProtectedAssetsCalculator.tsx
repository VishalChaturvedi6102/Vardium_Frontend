import { CalculatorFieldList } from '@/features/calculators/components/CalculatorFieldList'
import { CalculatorPageLayout } from '@/features/calculators/components/CalculatorPageLayout'
import { calculateProtectedAssets } from '@/features/calculators/engine/protectedAssets'
import { useCalculatorForm } from '@/features/calculators/hooks/useCalculatorForm'
import { buildLeadMessage } from '@/features/calculators/lib/buildLeadMessage'
import {
  protectedAssetsSchema,
  type ProtectedAssetsFormValues,
} from '@/features/calculators/schemas/socialBenefitSchemas'
import type {
  CalculatorFieldDefinition,
  ResultMetric,
} from '@/features/calculators/types'
import { useFormatters } from '@/hooks/useFormatters'
import { useI18n } from '@/i18n/useI18n'

const defaultProtectedAssetsValues: ProtectedAssetsFormValues = {
  age: 35,
  hasPartner: false,
  partnerAge: 35,
  childrenCount: 0,
  assets: 8000,
}

const fieldDefinitions: CalculatorFieldDefinition<keyof ProtectedAssetsFormValues>[] = [
  { kind: 'number', name: 'age', unit: 'years' },
  { kind: 'checkbox', name: 'hasPartner' },
  {
    kind: 'number',
    name: 'partnerAge',
    unit: 'years',
    visibleWhen: { field: 'hasPartner', equals: true },
  },
  { kind: 'number', name: 'childrenCount' },
  { kind: 'number', name: 'assets', unit: 'euro' },
]

export function ProtectedAssetsCalculator() {
  const { messages } = useI18n()
  const { fields, results, note } = messages.calculatorPages.schonvermoegen
  const format = useFormatters()
  const form = useCalculatorForm(protectedAssetsSchema, defaultProtectedAssetsValues)
  const { inputs } = form

  const result =
    inputs &&
    calculateProtectedAssets({
      ...inputs,
      partnerAge: inputs.hasPartner ? inputs.partnerAge : undefined,
    })
  const metrics: ResultMetric[] | null = result && [
    {
      id: 'totalAllowance',
      label: results.totalAllowance,
      value: format.currency(result.totalAllowance),
      isPrimary: true,
    },
    {
      id: 'excessAssets',
      label: results.excessAssets,
      value: format.currency(result.excessAssets),
    },
    {
      id: 'freeAmount',
      label: results.freeAmount,
      value: format.currency(Math.max(0, result.totalAllowance - (inputs?.assets ?? 0))),
    },
    {
      id: 'applicantAllowance',
      label: results.applicantAllowance,
      value: format.currency(result.applicantAllowance),
    },
    ...(result.partnerAllowance > 0
      ? [
          {
            id: 'partnerAllowance',
            label: results.partnerAllowance,
            value: format.currency(result.partnerAllowance),
          },
        ]
      : []),
    ...(result.childrenAllowance > 0
      ? [
          {
            id: 'childrenAllowance',
            label: results.childrenAllowance,
            value: format.currency(result.childrenAllowance),
          },
        ]
      : []),
  ]

  const lead =
    inputs && metrics
      ? {
          consultationTopic: 'other',
          message: buildLeadMessage(messages.calculators.items.schonvermoegen.title, [
            { label: fields.assets, value: format.currency(inputs.assets) },
            ...metrics.slice(0, 2),
          ]),
        }
      : null

  return (
    <CalculatorPageLayout
      calculatorId="schonvermoegen"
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
