import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form'
import { Checkbox } from '@/components/ui/checkbox'
import { Field } from '@/components/ui/field'
import { Label } from '@/components/ui/label'
import { CalculatorFieldHint } from '@/features/calculators/components/CalculatorFieldHint'
import { getFieldHintId } from '@/features/calculators/lib/fieldHint'

type CalculatorCheckboxFieldProps<Values extends FieldValues> = {
  name: Path<Values>
  control: Control<Values>
  label: string
  hint?: string
}

export function CalculatorCheckboxField<Values extends FieldValues>({
  name,
  control,
  label,
  hint,
}: CalculatorCheckboxFieldProps<Values>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <Field>
          <Label className="items-start gap-2.5 text-label-md font-normal text-slate-navy">
            <Checkbox
              checked={field.value as boolean}
              onCheckedChange={field.onChange}
              onBlur={field.onBlur}
              aria-describedby={hint ? getFieldHintId(name) : undefined}
              className="mt-0.5"
            />
            {label}
          </Label>
          <CalculatorFieldHint fieldId={name} hint={hint} />
        </Field>
      )}
    />
  )
}
