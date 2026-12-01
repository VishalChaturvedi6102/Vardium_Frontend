import { useWatch, type FieldError, type FieldValues, type Path } from 'react-hook-form'
import { CalculatorCheckboxField } from '@/features/calculators/components/CalculatorCheckboxField'
import { CalculatorNumberField } from '@/features/calculators/components/CalculatorNumberField'
import { CalculatorSelectField } from '@/features/calculators/components/CalculatorSelectField'
import type { useCalculatorForm } from '@/features/calculators/hooks/useCalculatorForm'
import { isFieldVisible } from '@/features/calculators/lib/fieldVisibility'
import type { CalculatorFieldDefinition } from '@/features/calculators/types'
import { LOCALE_FORMAT_TAGS } from '@/i18n/localeConfig'
import { localizeFieldError } from '@/lib/forms'
import { useI18n } from '@/i18n/useI18n'

type CalculatorFieldListProps<Values extends FieldValues> = {
  definitions: CalculatorFieldDefinition<Extract<keyof Values, string>>[]
  // Visible label per field name (from the calculator's i18n block)
  labels: Record<string, string>
  // Optional help text per field name, shown below the field
  hints?: Record<string, string>
  form: Pick<
    ReturnType<typeof useCalculatorForm<Values>>,
    'register' | 'control' | 'errors'
  >
}

// Renders number, select and checkbox inputs from field definitions (data-driven forms).
export function CalculatorFieldList<Values extends FieldValues>({
  definitions,
  labels,
  hints,
  form: { register, control, errors },
}: CalculatorFieldListProps<Values>) {
  const { locale, messages } = useI18n()
  const values: Record<string, unknown> = useWatch({ control })

  return definitions
    .filter((definition) => isFieldVisible(definition, values))
    .map((definition) => {
      const { name } = definition
      // Definitions list top-level keys of Values, which are valid RHF paths
      const fieldName = name as unknown as Path<Values>
      const common = { label: labels[name], hint: hints?.[name] }

      if (definition.kind === 'number') {
        const error = localizeFieldError(
          errors[name] as FieldError | undefined,
          messages.calculatorPages.validation,
          LOCALE_FORMAT_TAGS[locale],
        )
        return (
          <CalculatorNumberField
            key={name}
            {...common}
            id={name}
            unit={definition.unit}
            error={error}
            {...register(fieldName, { valueAsNumber: true })}
          />
        )
      }

      if (definition.kind === 'select') {
        return (
          <CalculatorSelectField
            key={name}
            {...common}
            name={fieldName}
            control={control}
            optionGroup={definition.optionGroup}
          />
        )
      }

      return (
        <CalculatorCheckboxField
          key={name}
          {...common}
          name={fieldName}
          control={control}
        />
      )
    })
}
