import { describe, expect, it } from 'vitest'
import type { EmployerCostResult } from '@/features/calculators/engine/employerCost'
import { buildEmployerCostMetrics } from '@/features/calculators/lib/buildEmployerCostMetrics'

const labels = {
  pension: 'Pension',
  unemployment: 'Unemployment',
  health: 'Health',
  care: 'Care',
}

const result: EmployerCostResult = {
  pension: 372,
  unemployment: 52,
  health: 350,
  care: 72,
  totalSocialSecurity: 846,
  totalEmployerCost: 4846,
}

const formatCurrency = (value: number) => `${value.toFixed(2)} €`
const idsOf = (employerCost: EmployerCostResult) =>
  buildEmployerCostMetrics(employerCost, labels, formatCurrency).map(({ id }) => id)

describe('buildEmployerCostMetrics', () => {
  it('lists every share the employer pays, in a fixed order', () => {
    expect(idsOf(result)).toEqual(['pension', 'unemployment', 'health', 'care'])
  })

  it('leaves out shares that are not paid', () => {
    expect(idsOf({ ...result, pension: 0, care: 0 })).toEqual(['unemployment', 'health'])
  })

  it('labels and formats each row', () => {
    const [pension] = buildEmployerCostMetrics(result, labels, formatCurrency)
    expect(pension).toEqual({ id: 'pension', label: 'Pension', value: '372.00 €' })
  })
})
