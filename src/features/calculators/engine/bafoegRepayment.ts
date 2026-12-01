import {
  bafoegEarlyRepayment,
  bafoegRepayment,
} from '@/features/calculators/parameters/bafoeg'

export type BafoegRepaymentInput = {
  // Total loan received from BAföG
  loanAmount: number
  monthlyInstalment: number
  // Year in which the standard period of study ends
  studyEndYear: number
  // Debt to pay off early; 0 for none
  earlyRepaymentAmount?: number
}

export type BafoegRepaymentResult = {
  // Amount that has to be repaid: the loan up to the cap of 10,010 €
  repayableAmount: number
  // Part of the loan above the cap that is waived
  waivedAmount: number
  instalments: number
  lastInstalment: number
  firstYear: number
  lastYear: number
  earlyDiscountPercent: number
  // What the early payoff costs after the discount, and what it saves
  earlyPaymentAmount: number
  earlySaving: number
}

const MONTHS_PER_YEAR = 12

const roundToCents = (amount: number): number => Math.round(amount * 100) / 100

// A partial payoff below 500 € earns no discount unless it clears the whole debt.
export function calculateEarlyRepayment(
  payoff: number,
  repayableAmount: number,
): Pick<
  BafoegRepaymentResult,
  'earlyDiscountPercent' | 'earlyPaymentAmount' | 'earlySaving'
> {
  const cleared = Math.min(payoff, repayableAmount)
  const isEligible =
    cleared > 0 &&
    (cleared >= bafoegEarlyRepayment.minimumPartialPayment || cleared === repayableAmount)
  if (!isEligible)
    return { earlyDiscountPercent: 0, earlyPaymentAmount: 0, earlySaving: 0 }

  const step = bafoegEarlyRepayment.steps.find((candidate) => cleared <= candidate.upTo)
  const percent = step?.percent ?? 0
  const saving = roundToCents((cleared * percent) / 100)
  return {
    earlyDiscountPercent: percent,
    earlyPaymentAmount: roundToCents(cleared - saving),
    earlySaving: saving,
  }
}

// § 18 BAföG: repayment starts five years after the standard period of study, instalments of at
// least 130 €; the debt above 10,010 € is waived. The loan is interest-free. Reduced instalments
// for low income (§ 18a) are not modelled. The early-payoff discount only values the payoff itself.
export function calculateBafoegRepayment(
  input: BafoegRepaymentInput,
): BafoegRepaymentResult {
  const repayableAmount = Math.min(input.loanAmount, bafoegRepayment.maximumRepayment)
  const instalments = Math.ceil(repayableAmount / input.monthlyInstalment)
  const firstYear = input.studyEndYear + bafoegRepayment.yearsUntilStart
  // Repayment starts in the first month of that year
  const lastYear = firstYear + Math.max(0, Math.ceil(instalments / MONTHS_PER_YEAR) - 1)

  return {
    repayableAmount,
    waivedAmount: input.loanAmount - repayableAmount,
    instalments,
    lastInstalment:
      instalments === 0
        ? 0
        : Math.round(
            (repayableAmount - (instalments - 1) * input.monthlyInstalment) * 100,
          ) / 100,
    firstYear,
    lastYear,
    ...calculateEarlyRepayment(input.earlyRepaymentAmount ?? 0, repayableAmount),
  }
}
