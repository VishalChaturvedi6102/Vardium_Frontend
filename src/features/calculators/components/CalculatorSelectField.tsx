import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form'
import { Field, FieldLabel } from '@/components/ui/field'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { CalculatorFieldHint } from '@/features/calculators/components/CalculatorFieldHint'
import { getFieldHintId } from '@/features/calculators/lib/fieldHint'
import type { CalculatorOptionGroup } from '@/features/calculators/types'
import { useI18n } from '@/i18n/useI18n'

type CalculatorSelectFieldProps<Values extends FieldValues> = {
  name: Path<Values>
  control: Control<Values>
  label: string
  hint?: string
  optionGroup: CalculatorOptionGroup
}

export function CalculatorSelectField<Values extends FieldValues>({
  name,
  control,
  label,
  hint,
  optionGroup,
}: CalculatorSelectFieldProps<Values>) {
  const { options } = useI18n().messages.calculatorPages
  const optionItems = Object.entries(options[optionGroup]).map(
    ([value, optionLabel]) => ({
      value,
      label: optionLabel,
    }),
  )

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <Field>
          <FieldLabel htmlFor={name}>{label}</FieldLabel>
          <Select
            items={optionItems}
            value={field.value as string}
            onValueChange={(value) => field.onChange(value)}
          >
            <SelectTrigger
              id={name}
              className="w-full"
              aria-describedby={hint ? getFieldHintId(name) : undefined}
              onBlur={field.onBlur}
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {optionItems.map(({ value, label: optionLabel }) => (
                <SelectItem key={value} value={value}>
                  {optionLabel}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <CalculatorFieldHint fieldId={name} hint={hint} />
        </Field>
      )}
    />
  )
}
