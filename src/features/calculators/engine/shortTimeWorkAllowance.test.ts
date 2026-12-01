import { describe, expect, it } from 'vitest'
import { calculateBenefitNetPay } from '@/features/calculators/engine/benefitNetPay'
import {
  calculateShortTimeWorkAllowance,
  type ShortTimeWorkInput,
} from '@/features/calculators/engine/shortTimeWorkAllowance'

const baseInput: ShortTimeWorkInput = {
  targetGross: 4000,
  actualGross: 2000,
  taxClass: 1,
  hasChild: false,
}

const resultFor = (override: Partial<ShortTimeWorkInput>) =>
  calculateShortTimeWorkAllowance({ ...baseInput, ...override })

describe('short-time work allowance', () => {
  it('pays 60 % of the net pay difference between target and actual pay', () => {
    const result = resultFor({})
    const targetNet = calculateBenefitNetPay(4000, 1)
    const actualNet = calculateBenefitNetPay(2000, 1)

    expect(result.targetNetPay).toBe(targetNet)
    expect(result.actualNetPay).toBe(actualNet)
    expect(result.netDifference).toBeCloseTo(targetNet - actualNet, 2)
    expect(result.monthlyAmount).toBeCloseTo((targetNet - actualNet) * 0.6, 2)
  })

  it('pays 67 % with a child', () => {
    const withChild = resultFor({ hasChild: true })
    expect(withChild.monthlyAmount).toBeCloseTo(withChild.netDifference * 0.67, 2)
  })

  it('rounds target and actual pay up to the next multiple of 20 €', () => {
    // 3,981 € → 4,000 €, 1,985 € → 2,000 €
    expect(resultFor({ targetGross: 3981, actualGross: 1985 })).toEqual(resultFor({}))
    expect(resultFor({ targetGross: 4001 }).targetNetPay).toBe(
      calculateBenefitNetPay(4020, 1),
    )
  })

  it('pays nothing when the actual pay equals the target pay', () => {
    expect(resultFor({ actualGross: 4000 })).toMatchObject({
      netDifference: 0,
      monthlyAmount: 0,
    })
  })

  it('pays the most when no pay is earned', () => {
    expect(resultFor({ actualGross: 0 }).monthlyAmount).toBeGreaterThan(
      resultFor({}).monthlyAmount,
    )
  })

  it('never pays a negative amount if the actual pay is higher', () => {
    expect(resultFor({ actualGross: 5000 }).monthlyAmount).toBe(0)
  })
})
