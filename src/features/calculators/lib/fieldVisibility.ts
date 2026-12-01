import type { CalculatorFieldDefinition } from '@/features/calculators/types'

export const isFieldVisible = (
  { visibleWhen }: Pick<CalculatorFieldDefinition<string>, 'visibleWhen'>,
  values: Record<string, unknown>,
): boolean => !visibleWhen || values[visibleWhen.field] === visibleWhen.equals
