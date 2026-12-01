import { CalculatorFieldList } from '@/features/calculators/components/CalculatorFieldList'
import { CalculatorPageLayout } from '@/features/calculators/components/CalculatorPageLayout'
import { calculateBasicIncomeSupport } from '@/features/calculators/engine/basicIncomeSupport'
import { useCalculatorForm } from '@/features/calculators/hooks/useCalculatorForm'
import { buildLeadMessage } from '@/features/calculators/lib/buildLeadMessage'
import {
  basicIncomeSupportSchema,
  type BasicIncomeSupportFormValues,
} from '@/features/calculators/schemas/socialBenefitSchemas'
import type {
  CalculatorFieldDefinition,
  ResultMetric,
} from '@/features/calculators/types'
import { useFormatters } from '@/hooks/useFormatters'
import { useI18n } from '@/i18n/useI18n'

const defaultBasicIncomeSupportValues: BasicIncomeSupportFormValues = {
  householdType: 'single',
  age: 35,
  partnerAge: 35,
  childrenUnder6: 0,
  children6to13: 0,
  children14to17: 0,
  childrenUnder7: 0,
  childrenUnder16: 0,
  isPregnant: false,
  housingCosts: 500,
  monthlyGrossEarnings: 0,
  monthlyNetEarnings: 0,
  otherIncome: 0,
  assets: 0,
}

const isCouple = { field: 'householdType', equals: 'couple' } as const
const isSingleParent = { field: 'householdType', equals: 'singleParent' } as const

const fieldDefinitions: CalculatorFieldDefinition<keyof BasicIncomeSupportFormValues>[] =
  [
    { kind: 'select', name: 'householdType', optionGroup: 'householdType' },
    { kind: 'number', name: 'age', unit: 'years' },
    { kind: 'number', name: 'partnerAge', unit: 'years', visibleWhen: isCouple },
    { kind: 'number', name: 'childrenUnder6' },
    { kind: 'number', name: 'children6to13' },
    { kind: 'number', name: 'children14to17' },
    { kind: 'number', name: 'childrenUnder7', visibleWhen: isSingleParent },
    { kind: 'number', name: 'childrenUnder16', visibleWhen: isSingleParent },
    { kind: 'checkbox', name: 'isPregnant' },
    { kind: 'number', name: 'housingCosts', unit: 'euro' },
    { kind: 'number', name: 'monthlyGrossEarnings', unit: 'euro' },
    { kind: 'number', name: 'monthlyNetEarnings', unit: 'euro' },
    { kind: 'number', name: 'otherIncome', unit: 'euro' },
    { kind: 'number', name: 'assets', unit: 'euro' },
  ]

export function BasicIncomeSupportCalculator() {
  const { messages } = useI18n()
  const { fields, hints, results, assetsTooHigh, note } =
    messages.calculatorPages.grundsicherung
  const format = useFormatters()
  const form = useCalculatorForm(
    basicIncomeSupportSchema,
    defaultBasicIncomeSupportValues,
  )
  const { inputs } = form

  const result =
    inputs &&
    calculateBasicIncomeSupport({
      ...inputs,
      partnerAge: inputs.householdType === 'couple' ? inputs.partnerAge : undefined,
      childrenUnder7: inputs.householdType === 'singleParent' ? inputs.childrenUnder7 : 0,
      childrenUnder16:
        inputs.householdType === 'singleParent' ? inputs.childrenUnder16 : 0,
    })
  const isEntitled = result !== null && result.excessAssets === 0
  const metrics: ResultMetric[] | null =
    result && isEntitled
      ? [
          {
            id: 'monthlyBenefit',
            label: results.monthlyBenefit,
            value: format.currency(result.monthlyBenefit, 2),
            isPrimary: true,
          },
          {
            id: 'totalNeed',
            label: results.totalNeed,
            value: format.currency(result.totalNeed, 2),
          },
          {
            id: 'regelbedarf',
            label: results.regelbedarf,
            value: format.currency(result.regelbedarf, 2),
          },
          ...(result.additionalNeeds > 0
            ? [
                {
                  id: 'additionalNeeds',
                  label: results.additionalNeeds,
                  value: format.currency(result.additionalNeeds, 2),
                },
              ]
            : []),
          {
            id: 'housingCosts',
            label: results.housingCosts,
            value: format.currency(result.housingCosts, 2),
          },
          {
            id: 'countedIncome',
            label: results.countedIncome,
            value: format.currency(result.countedIncome, 2),
          },
        ]
      : null

  const lead =
    inputs && metrics
      ? {
          consultationTopic: 'other',
          message: buildLeadMessage(messages.calculators.items.grundsicherung.title, [
            { label: fields.housingCosts, value: format.currency(inputs.housingCosts) },
            ...metrics.slice(0, 1),
          ]),
        }
      : null

  return (
    <CalculatorPageLayout
      calculatorId="grundsicherung"
      calculation={form.calculation}
      metrics={metrics}
      lead={lead}
      note={note}
      emptyMessage={result && !isEntitled ? assetsTooHigh : undefined}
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
