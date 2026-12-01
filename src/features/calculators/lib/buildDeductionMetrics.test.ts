import { describe, expect, it } from 'vitest'
import type { GrossToNetResult } from '@/features/calculators/engine/grossToNet'
import { buildDeductionMetrics } from '@/features/calculators/lib/buildDeductionMetrics'

const labels = {
  wageTax: 'Wage tax',
  solidaritySurcharge: 'Soli',
  churchTax: 'Church tax',
  pension: 'Pension',
  unemployment: 'Unemployment',
  health: 'Health',
  care: 'Care',
  totalDeductions: 'Total',
}

const result: GrossToNetResult = {
  monthlyGross: 4000,
  wageTax: 524.5,
  solidaritySurcharge: 0,
  churchTax: 0,
  pension: 372,
  unemployment: 52,
  health: 350,
  care: 96,
  totalDeductions: 1394.5,
  monthlyNet: 2605.5,
}

const formatCurrency = (value: number) => `${value.toFixed(2)} €`
const idsOf = (grossToNetResult: GrossToNetResult) =>
  buildDeductionMetrics(grossToNetResult, labels, formatCurrency).map(({ id }) => id)

describe('buildDeductionMetrics', () => {
  it('hides optional deductions that are not charged', () => {
    expect(idsOf(result)).toEqual([
      'wageTax',
      'pension',
      'unemployment',
      'health',
      'care',
      'totalDeductions',
    ])
  })

  it('shows church tax and solidarity surcharge once they are charged', () => {
    expect(idsOf({ ...result, churchTax: 40, solidaritySurcharge: 10 })).toEqual([
      'wageTax',
      'solidaritySurcharge',
      'churchTax',
      'pension',
      'unemployment',
      'health',
      'care',
      'totalDeductions',
    ])
  })

  it('hides exempted insurances but always keeps wage tax, health and the total', () => {
    expect(
      idsOf({
        ...result,
        wageTax: 0,
        health: 0,
        pension: 0,
        unemployment: 0,
        care: 0,
      }),
    ).toEqual(['wageTax', 'health', 'totalDeductions'])
  })

  it('labels and formats each row', () => {
    const [wageTax] = buildDeductionMetrics(result, labels, formatCurrency)
    expect(wageTax).toEqual({ id: 'wageTax', label: 'Wage tax', value: '524.50 €' })
  })
})
