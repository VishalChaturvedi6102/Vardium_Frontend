import { z } from 'zod'
import type { TaxYear } from '@/features/calculators/parameters/taxYearTypes'

// Select values are strings; they map to the TaxYear numbers of the parameter registry
const taxYearValues = ['2026', '2025'] as const satisfies readonly `${TaxYear}`[]
const taxClassValues = ['1', '2', '3', '4', '5', '6'] as const

export const taxYearField = z.enum(taxYearValues)
export const taxClassField = z.enum(taxClassValues)
