import { describe, expect, it } from 'vitest'
import { calculateBenefitNetPay } from '@/features/calculators/engine/benefitNetPay'
import type { TaxClass } from '@/features/calculators/engine/taxClass'

// Net pay = gross − 20 % flat social security − wage tax − solidarity surcharge. The wage tax values
// are answers of the BMF interface (2026, average additional rate 2.9 %, no childless surcharge).
const officialCases: [TaxClass, number, number][] = [
  // [class, gross, expected net pay]
  [1, 2959, 2959 - 591.8 - 289.0],
  [1, 3000, 3000 - 600 - 298.0],
  [1, 4500, 4500 - 900 - 658.83],
  [3, 4000, 4000 - 800 - 207.66],
  [3, 6500, 6500 - 1300 - 757.83],
  [4, 3000, 3000 - 600 - 298.0],
  [5, 2500, 2500 - 500 - 472.0],
  [6, 3000, 3000 - 600 - 671.83],
  [2, 3500, 3500 - 700 - 311.0],
  // At the ceiling the solidarity surcharge of 35.76 € applies as well
  [1, 8450, 8450 - 1690 - 1996.41 - 35.76],
]

describe('benefit net pay (Leistungsentgelt)', () => {
  it.each(officialCases)(
    'class %i at %d € matches the BMF wage tax',
    (taxClass, gross, net) => {
      expect(calculateBenefitNetPay(gross, taxClass)).toBeCloseTo(net, 2)
    },
  )

  it('counts gross pay only up to the pension ceiling of 8,450 € a month', () => {
    expect(calculateBenefitNetPay(12_000, 1)).toBe(calculateBenefitNetPay(8450, 1))
  })

  it('is lower in the unfavourable tax classes', () => {
    const net = (taxClass: TaxClass) => calculateBenefitNetPay(3000, taxClass)
    expect(net(3)).toBeGreaterThan(net(1))
    expect(net(5)).toBeLessThan(net(1))
    expect(net(6)).toBeLessThan(net(5))
  })
})
