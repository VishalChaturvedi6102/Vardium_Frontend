import type { GrossToNetInput } from '@/features/calculators/engine/grossToNet'
import type { TaxClass } from '@/features/calculators/engine/taxClass'
import { toMonthlyAmount, type GrossPeriod } from '@/features/calculators/lib/grossPeriod'
import {
  getChurchTaxRatePercent,
  isSaxonyState,
} from '@/features/calculators/parameters/federalStates'
import { socialSecurity } from '@/features/calculators/parameters/taxYear2026'
import type {
  EmployeeDetailValues,
  GrossToNetFormValues,
} from '@/features/calculators/schemas/taxCalculatorSchemas'
import type { TaxYear } from '@/features/calculators/parameters/taxYearTypes'
import type { CalculatorFieldDefinition } from '@/features/calculators/types'

// Rürup form: church tax is chosen directly as a rate (no federal state there)
export const toChurchTaxRatePercent = (churchTax: string): number =>
  churchTax === 'none' ? 0 : Number(churchTax)

export const defaultEmployeeDetailValues: EmployeeDetailValues = {
  taxYear: '2026',
  taxClass: '1',
  federalState: 'hamburg',
  hasChurchTax: false,
  age: 30,
  childrenCount: 0,
  childAllowanceCount: 0,
  healthInsuranceType: 'statutory',
  privateMonthlyPremium: 500,
  hasEmployerSubsidy: true,
  healthAdditionalRatePercent: socialSecurity.averageHealthAdditionalRatePercent,
  isPensionInsured: true,
  isUnemploymentInsured: true,
  annualTaxAllowance: 0,
  monthlyNonCashBenefit: 0,
}

export const defaultEmployeeValues: GrossToNetFormValues = {
  period: 'month',
  grossAmount: 4000,
  ...defaultEmployeeDetailValues,
}

const isPrivateInsurance = { field: 'healthInsuranceType', equals: 'private' } as const

export const periodFieldDefinition: CalculatorFieldDefinition<'period'> = {
  kind: 'select',
  name: 'period',
  optionGroup: 'period',
}

export const grossAmountFieldDefinition: CalculatorFieldDefinition<'grossAmount'> = {
  kind: 'number',
  name: 'grossAmount',
  unit: 'euro',
}

export const employeeDetailFieldDefinitions: CalculatorFieldDefinition<
  keyof EmployeeDetailValues
>[] = [
  { kind: 'select', name: 'taxYear', optionGroup: 'taxYear' },
  { kind: 'select', name: 'taxClass', optionGroup: 'taxClass' },
  { kind: 'select', name: 'federalState', optionGroup: 'federalState' },
  { kind: 'checkbox', name: 'hasChurchTax' },
  { kind: 'number', name: 'age', unit: 'years' },
  { kind: 'number', name: 'childrenCount' },
  { kind: 'number', name: 'childAllowanceCount' },
  { kind: 'select', name: 'healthInsuranceType', optionGroup: 'healthInsuranceType' },
  {
    kind: 'number',
    name: 'privateMonthlyPremium',
    unit: 'euro',
    visibleWhen: isPrivateInsurance,
  },
  { kind: 'checkbox', name: 'hasEmployerSubsidy', visibleWhen: isPrivateInsurance },
  { kind: 'number', name: 'healthAdditionalRatePercent', unit: 'percent' },
  { kind: 'checkbox', name: 'isPensionInsured' },
  { kind: 'checkbox', name: 'isUnemploymentInsured' },
  { kind: 'number', name: 'annualTaxAllowance', unit: 'euro' },
  { kind: 'number', name: 'monthlyNonCashBenefit', unit: 'euro' },
]

export const employeeFieldDefinitions: CalculatorFieldDefinition<
  keyof GrossToNetFormValues
>[] = [
  periodFieldDefinition,
  grossAmountFieldDefinition,
  ...employeeDetailFieldDefinitions,
]

// Form values (strings for selects) -> engine input without the amount
export const toEmployeeInput = (
  values: EmployeeDetailValues,
): Omit<GrossToNetInput, 'monthlyGross'> => ({
  taxYear: Number(values.taxYear) as TaxYear,
  taxClass: Number(values.taxClass) as TaxClass,
  childAllowanceCount: values.childAllowanceCount,
  childrenCount: values.childrenCount,
  churchTaxRatePercent: values.hasChurchTax
    ? getChurchTaxRatePercent(values.federalState)
    : 0,
  healthAdditionalRatePercent: values.healthAdditionalRatePercent,
  isSaxony: isSaxonyState(values.federalState),
  age: values.age,
  // Voluntary statutory insurance is calculated like compulsory insurance
  privateHealthInsurance:
    values.healthInsuranceType === 'private'
      ? {
          monthlyPremium: values.privateMonthlyPremium,
          hasEmployerSubsidy: values.hasEmployerSubsidy,
        }
      : undefined,
  isExemptFromPensionInsurance: !values.isPensionInsured,
  isExemptFromUnemploymentInsurance: !values.isUnemploymentInsured,
  annualTaxAllowance: values.annualTaxAllowance,
  monthlyNonCashBenefit: values.monthlyNonCashBenefit,
})

export const toGrossToNetInput = (values: GrossToNetFormValues): GrossToNetInput => ({
  ...toEmployeeInput(values),
  monthlyGross: toMonthlyAmount(values.grossAmount, values.period),
})

// "4,000 € / month" for the lead message
export const formatAmountWithPeriod = (
  amount: number,
  period: GrossPeriod,
  formatCurrency: (value: number) => string,
  periodLabels: Record<GrossPeriod, string>,
): string => `${formatCurrency(amount)} / ${periodLabels[period]}`
