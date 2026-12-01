import { describe, expect, it } from 'vitest'
import {
  calculateBafoegRepayment,
  type BafoegRepaymentInput,
} from '@/features/calculators/engine/bafoegRepayment'

const baseInput: BafoegRepaymentInput = {
  loanAmount: 10_000,
  monthlyInstalment: 130,
  studyEndYear: 2030,
}

const resultFor = (override: Partial<BafoegRepaymentInput>) =>
  calculateBafoegRepayment({ ...baseInput, ...override })

// § 18 BAföG: at least 130 € a month, the debt above 10,010 € (77 × 130 €) is waived
describe('BAföG repayment', () => {
  it('repays a loan in instalments of 130 €', () => {
    // 76 × 130 = 9,880 €, the 77th instalment is 120 €
    expect(resultFor({})).toMatchObject({
      repayableAmount: 10_000,
      waivedAmount: 0,
      instalments: 77,
      lastInstalment: 120,
    })
  })

  it('caps the repayment at 10,010 € and waives the rest', () => {
    expect(resultFor({ loanAmount: 20_000 })).toMatchObject({
      repayableAmount: 10_010,
      waivedAmount: 9990,
      instalments: 77,
      lastInstalment: 130,
    })
  })

  it('repays faster with higher instalments', () => {
    // 10,010 / 300 = 33.4 → 34 instalments, the last one 110 €
    expect(resultFor({ loanAmount: 20_000, monthlyInstalment: 300 })).toMatchObject({
      instalments: 34,
      lastInstalment: 110,
    })
  })

  it('starts five years after the end of the standard period of study', () => {
    // 77 instalments from January 2035 end in 2041
    expect(resultFor({})).toMatchObject({ firstYear: 2035, lastYear: 2041 })
    expect(resultFor({ monthlyInstalment: 1000 })).toMatchObject({
      firstYear: 2035,
      lastYear: 2035,
    })
  })

  it('has nothing to repay without a loan', () => {
    expect(resultFor({ loanAmount: 0 })).toMatchObject({
      repayableAmount: 0,
      instalments: 0,
      lastInstalment: 0,
    })
  })
})

describe('early repayment discount (DarlehensV annex)', () => {
  const base = { loanAmount: 10_000, monthlyInstalment: 130, studyEndYear: 2030 }

  it('gives 21 % when the whole 10,000 € debt is paid off (7,900 € to pay)', () => {
    const result = calculateBafoegRepayment({ ...base, earlyRepaymentAmount: 10_000 })
    expect(result.earlyDiscountPercent).toBe(21)
    expect(result.earlyPaymentAmount).toBe(7_900)
    expect(result.earlySaving).toBe(2_100)
  })

  it('uses the step of the amount paid off', () => {
    expect(
      calculateBafoegRepayment({ ...base, earlyRepaymentAmount: 2_000 })
        .earlyDiscountPercent,
    ).toBe(8)
    // 2,000.01 € falls into the next step (up to 2,500 €)
    expect(
      calculateBafoegRepayment({ ...base, earlyRepaymentAmount: 2_000.01 })
        .earlyDiscountPercent,
    ).toBe(9)
  })

  it('needs 500 € for a partial payoff but accepts a smaller whole debt', () => {
    expect(
      calculateBafoegRepayment({ ...base, earlyRepaymentAmount: 499 }).earlySaving,
    ).toBe(0)
    expect(
      calculateBafoegRepayment({ ...base, earlyRepaymentAmount: 500 }).earlyPaymentAmount,
    ).toBe(475)
    const small = calculateBafoegRepayment({
      ...base,
      loanAmount: 300,
      earlyRepaymentAmount: 300,
    })
    expect(small.earlyDiscountPercent).toBe(5)
    expect(small.earlyPaymentAmount).toBe(285)
  })

  it('has no discount when nothing is paid off, and caps the payoff at the repayable debt', () => {
    expect(calculateBafoegRepayment(base).earlySaving).toBe(0)
    const capped = calculateBafoegRepayment({
      ...base,
      loanAmount: 12_000,
      earlyRepaymentAmount: 50_000,
    })
    // repayable debt is 10,010 €, in the step up to 10,500 € (21.5 %)
    expect(capped.earlyDiscountPercent).toBe(21.5)
    expect(capped.earlySaving).toBe(2_152.15)
  })
})
