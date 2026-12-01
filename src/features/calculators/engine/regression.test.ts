import { describe, expect, it } from 'vitest'
import { calculateCompanyPension } from '@/features/calculators/engine/companyPension'
import {
  calculateGrossToNet,
  type GrossToNetInput,
  type GrossToNetResult,
} from '@/features/calculators/engine/grossToNet'

// Regression pins: results of the engine before the Website_1 feature work (cross-checked by
// wageTax.bmf.test.ts). Old inputs must keep producing exactly these values.
const baseInput: GrossToNetInput = {
  monthlyGross: 4000,
  taxClass: 1,
  childAllowanceCount: 0,
  childrenCount: 0,
  churchTaxRatePercent: 0,
  healthAdditionalRatePercent: 2.9,
  isSaxony: false,
}

const grossToNetPins: [string, Partial<GrossToNetInput>, Partial<GrossToNetResult>][] = [
  [
    'class I at 4,000 �',
    {},
    {
      wageTax: 524.5,
      solidaritySurcharge: 0,
      churchTax: 0,
      pension: 372,
      unemployment: 52,
      health: 350,
      care: 96,
      monthlyNet: 2605.5,
    },
  ],
  [
    'class I at 2,000 �',
    { monthlyGross: 2000 },
    {
      wageTax: 88.16,
      solidaritySurcharge: 0,
      churchTax: 0,
      pension: 186,
      unemployment: 26,
      health: 175,
      care: 48,
      monthlyNet: 1476.84,
    },
  ],
  [
    'class III with a child at 7,500 �',
    { monthlyGross: 7500, taxClass: 3, childAllowanceCount: 1, childrenCount: 1 },
    {
      wageTax: 1025.83,
      solidaritySurcharge: 0,
      churchTax: 0,
      pension: 697.5,
      unemployment: 97.5,
      health: 508.59,
      care: 104.62,
      monthlyNet: 5065.96,
    },
  ],
  [
    'class IV with church tax and two children',
    {
      monthlyGross: 5200,
      taxClass: 4,
      churchTaxRatePercent: 9,
      childrenCount: 2,
      childAllowanceCount: 1,
    },
    {
      wageTax: 852.5,
      solidaritySurcharge: 0,
      churchTax: 64.29,
      pension: 483.6,
      unemployment: 67.6,
      health: 455,
      care: 80.6,
      monthlyNet: 3196.41,
    },
  ],
  [
    'class V with 8 % church tax',
    { monthlyGross: 3800, taxClass: 5, churchTaxRatePercent: 8 },
    {
      wageTax: 877.83,
      solidaritySurcharge: 0,
      churchTax: 70.22,
      pension: 353.4,
      unemployment: 49.4,
      health: 332.5,
      care: 91.2,
      monthlyNet: 2025.45,
    },
  ],
  [
    'class VI at 1,800 �',
    { monthlyGross: 1800, taxClass: 6 },
    {
      wageTax: 275.16,
      solidaritySurcharge: 0,
      churchTax: 0,
      pension: 167.4,
      unemployment: 23.4,
      health: 157.5,
      care: 43.2,
      monthlyNet: 1133.34,
    },
  ],
  [
    'Saxony with three children above the health ceiling',
    {
      monthlyGross: 12_000,
      isSaxony: true,
      childrenCount: 3,
      healthAdditionalRatePercent: 3.5,
    },
    {
      wageTax: 3480.08,
      solidaritySurcharge: 191.4,
      churchTax: 0,
      pension: 785.85,
      unemployment: 109.85,
      health: 526.03,
      care: 104.62,
      monthlyNet: 6802.17,
    },
  ],
  [
    'class II with a child',
    { monthlyGross: 9000, taxClass: 2, childrenCount: 1, childAllowanceCount: 0.5 },
    {
      wageTax: 2078.25,
      solidaritySurcharge: 25.19,
      churchTax: 0,
      pension: 785.85,
      unemployment: 109.85,
      health: 508.59,
      care: 104.62,
      monthlyNet: 5387.65,
    },
  ],
  [
    'class I at the form maximum',
    { monthlyGross: 50_000, churchTaxRatePercent: 9 },
    {
      wageTax: 20192.5,
      solidaritySurcharge: 1110.58,
      churchTax: 1817.32,
      pension: 785.85,
      unemployment: 109.85,
      health: 508.59,
      care: 139.5,
      monthlyNet: 25335.81,
    },
  ],
]

const companyPensionPins = [
  [
    {},
    {
      netWithoutConversion: 2605.5,
      netWithConversion: 2443,
      netCost: 162.5,
      employerSubsidy: 45,
      totalContribution: 345,
    },
  ],
  [
    { monthlyGross: 6000, taxClass: 3, childrenCount: 2 },
    {
      netWithoutConversion: 4130.99,
      netWithConversion: 3945.87,
      netCost: 185.12,
      employerSubsidy: 45,
      totalContribution: 345,
    },
  ],
] as const

describe('gross to net regression pins', () => {
  it.each(grossToNetPins)('%s', (_name, override, expected) => {
    const result = calculateGrossToNet({ ...baseInput, ...override })
    for (const [key, value] of Object.entries(expected)) {
      expect(result[key as keyof GrossToNetResult], key).toBeCloseTo(value, 2)
    }
  })
})

describe('company pension regression pins', () => {
  it.each(companyPensionPins)('%j', (override, expected) => {
    const result = calculateCompanyPension({
      ...baseInput,
      ...override,
      monthlyConversion: 300,
      employerSubsidyPercent: 15,
    })
    for (const [key, value] of Object.entries(expected)) {
      expect(result[key as keyof typeof result], key).toBeCloseTo(value, 2)
    }
  })
})
