import { describe, expect, it } from 'vitest'
import {
  calculateProtectedAssets,
  getAssetAllowance,
} from '@/features/calculators/engine/protectedAssets'

// § 12 Abs. 2 SGB II: 5,000 / 10,000 / 12,500 / 20,000 € by age
describe('asset allowance by age', () => {
  it.each([
    [18, 5000],
    [29, 5000],
    [30, 10_000],
    [39, 10_000],
    [40, 12_500],
    [49, 12_500],
    [50, 20_000],
    [67, 20_000],
  ])('is %i years → %i €', (age, amount) => {
    expect(getAssetAllowance(age)).toBe(amount)
  })
})

describe('protected assets of a household', () => {
  const single = { age: 35, childrenCount: 0, assets: 0 }

  it('protects the allowance of one person', () => {
    expect(calculateProtectedAssets(single)).toMatchObject({
      applicantAllowance: 10_000,
      partnerAllowance: 0,
      childrenAllowance: 0,
      totalAllowance: 10_000,
      excessAssets: 0,
    })
  })

  it('adds the partner by age and 5,000 € per child', () => {
    const result = calculateProtectedAssets({
      age: 45,
      partnerAge: 28,
      childrenCount: 2,
      assets: 0,
    })
    expect(result.partnerAllowance).toBe(5000)
    expect(result.childrenAllowance).toBe(10_000)
    expect(result.totalAllowance).toBe(12_500 + 5000 + 10_000)
  })

  it('reports only the assets above the allowance', () => {
    expect(calculateProtectedAssets({ ...single, assets: 10_000 }).excessAssets).toBe(0)
    expect(calculateProtectedAssets({ ...single, assets: 10_001 }).excessAssets).toBe(1)
    expect(calculateProtectedAssets({ ...single, assets: 25_000 }).excessAssets).toBe(
      15_000,
    )
  })
})
