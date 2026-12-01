import type { Messages } from '@/i18n/locales/de'

export type CalculatorUnit =
  'euro' | 'percent' | 'years' | 'months' | 'hours' | 'kilometers'

export type CalculatorOptionGroup = keyof Messages['calculatorPages']['options']

type CalculatorFieldBase<Name extends string> = {
  name: Name
  // Shown only while the other field has this value (e.g. premium only for private insurance)
  visibleWhen?: { field: Name; equals: string | number | boolean }
}

export type CalculatorFieldDefinition<Name extends string> =
  | (CalculatorFieldBase<Name> & { kind: 'number'; unit?: CalculatorUnit })
  | (CalculatorFieldBase<Name> & { kind: 'select'; optionGroup: CalculatorOptionGroup })
  | (CalculatorFieldBase<Name> & { kind: 'checkbox' })

export type ResultMetric = {
  id: string
  label: string
  value: string
  isPrimary?: boolean
}

// Lead handed to the contact form: topic value + readable summary of inputs and result.
export type CalculatorLead = {
  consultationTopic: string
  message: string
}

export type CalculatorValidationKey = keyof Messages['calculatorPages']['validation']
