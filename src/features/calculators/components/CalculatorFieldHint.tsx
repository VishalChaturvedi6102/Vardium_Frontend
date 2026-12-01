import { FieldDescription } from '@/components/ui/field'
import { getFieldHintId } from '@/features/calculators/lib/fieldHint'

type CalculatorFieldHintProps = { fieldId: string; hint?: string }

// Inline help text below a field (readable by keyboard and touch, unlike a hover tooltip).
export function CalculatorFieldHint({ fieldId, hint }: CalculatorFieldHintProps) {
  if (!hint) return null

  return (
    <FieldDescription
      id={getFieldHintId(fieldId)}
      className="text-label-sm text-caption normal-case"
    >
      {hint}
    </FieldDescription>
  )
}
