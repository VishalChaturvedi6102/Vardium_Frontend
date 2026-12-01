import { z } from 'zod'

// Accepts empty input (NaN): fields that only apply sometimes are checked in a superRefine, so a
// stale value in a hidden field can never block the form.
export const conditionalNumber = z.number().or(z.nan())

// Validates one value with its strict schema and reports every issue on that field.
export function addFieldIssues(
  context: z.core.$RefinementCtx,
  field: string,
  schema: z.ZodType,
  value: unknown,
): void {
  const result = schema.safeParse(value)
  if (result.success) return
  for (const { message } of result.error.issues) {
    context.addIssue({ code: 'custom', path: [field], message })
  }
}
