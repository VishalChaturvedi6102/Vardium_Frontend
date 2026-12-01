import { describe, expect, it } from 'vitest'
import {
  calculateGrossToNet,
  type GrossToNetInput,
} from '@/features/calculators/engine/grossToNet'
import { calculateNetToGross } from '@/features/calculators/engine/netToGross'

const baseInput: Omit<GrossToNetInput, 'monthlyGross'> = {
  taxClass: 1,
  childAllowanceCount: 0,
  childrenCount: 0,
  churchTaxRatePercent: 0,
  healthAdditionalRatePercent: 2.9,
  isSaxony: false,
}

const taxClasses = [1, 2, 3, 4, 5, 6] as const
const grossSamples = [2000, 2500, 3333.33, 4000, 6500, 9000, 12_000, 50_000]

describe('net to gross', () => {
  it('finds the gross that pays out the target net, for every tax class', () => {
    for (const taxClass of taxClasses) {
      for (const gross of grossSamples) {
        const input = { ...baseInput, taxClass }
        const targetNet = calculateGrossToNet({
          ...input,
          monthlyGross: gross,
        }).monthlyNet

        const result = calculateNetToGross({ ...input, monthlyNet: targetNet })

        const label = `class ${taxClass}, gross ${gross}`
        expect(result, label).not.toBeNull()
        // Lowest gross reaching the target: never above the original, net within a cent or two
        expect(result!.monthlyGross, label).toBeLessThanOrEqual(gross)
        expect(result!.monthlyNet - targetNet, label).toBeGreaterThanOrEqual(0)
        expect(result!.monthlyNet - targetNet, label).toBeLessThan(0.02)
      }
    }
  })

  it('honours the options of the gross-to-net calculation', () => {
    const input: Omit<GrossToNetInput, 'monthlyGross'> = {
      ...baseInput,
      churchTaxRatePercent: 9,
      isSaxony: true,
      age: 22,
      privateHealthInsurance: { monthlyPremium: 600, hasEmployerSubsidy: true },
      isExemptFromPensionInsurance: true,
      annualTaxAllowance: 1200,
      monthlyNonCashBenefit: 300,
    }
    const targetNet = calculateGrossToNet({ ...input, monthlyGross: 5000 }).monthlyNet

    const result = calculateNetToGross({ ...input, monthlyNet: targetNet })

    expect(result!.monthlyGross).toBeLessThanOrEqual(5000)
    expect(result!.monthlyNet - targetNet).toBeLessThan(0.02)
  })

  it('returns the supported minimum when the target equals its net', () => {
    const minimumNet = calculateGrossToNet({
      ...baseInput,
      monthlyGross: 2000,
    }).monthlyNet
    expect(
      calculateNetToGross({ ...baseInput, monthlyNet: minimumNet })?.monthlyGross,
    ).toBe(2000)
  })

  it('is null when the target is below the net of the lowest supported gross', () => {
    expect(calculateNetToGross({ ...baseInput, monthlyNet: 500 })).toBeNull()
  })

  it('is null when the target exceeds the net of the highest supported gross', () => {
    expect(calculateNetToGross({ ...baseInput, monthlyNet: 100_000 })).toBeNull()
  })
})
