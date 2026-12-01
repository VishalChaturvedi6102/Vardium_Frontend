import { calculateIncomeTax } from '@/features/calculators/engine/incomeTax'
import { roundToCents } from '@/features/calculators/engine/socialSecurity'
import { tradeTax } from '@/features/calculators/parameters/tradeTax'

export type TradeTaxInput = {
  // Annual profit from the business
  profit: number
  debtInterest: number
  movableRents: number
  immovableRents: number
  licenseFees: number
  // Reductions of the trade income (e.g. the share of the property tax allowance)
  reductions: number
  // Municipal rate in percent
  assessmentRate: number
  // Taxable income and the other positive income of the entrepreneur, for the credit
  taxableIncome: number
  otherIncome: number
  isJointAssessment: boolean
}

export type TradeTaxResult = {
  addBack: number
  tradeIncome: number
  measureAmount: number
  tradeTax: number
  // Credit against the income tax (§ 35 EStG)
  incomeTaxCredit: number
  netBurden: number
  // Trade tax in percent of the profit
  tradeTaxRatePercent: number
}

// A quarter of the weighted sum of interest, rents and licences above 200,000 euros
export function calculateTradeTaxAddBack(
  input: Pick<
    TradeTaxInput,
    'debtInterest' | 'movableRents' | 'immovableRents' | 'licenseFees'
  >,
): number {
  const { weights } = tradeTax
  const weightedSum =
    input.debtInterest * weights.debtInterest +
    input.movableRents * weights.movableRents +
    input.immovableRents * weights.immovableRents +
    input.licenseFees * weights.licenseFees
  return Math.max(0, weightedSum - tradeTax.addBackAllowance) * tradeTax.addBackShare
}

// Credit: four times the measure amount, at most the trade tax paid and the share of the income tax
// that falls on the business income.
function calculateIncomeTaxCredit(
  input: TradeTaxInput,
  measureAmount: number,
  tradeTaxAmount: number,
): number {
  const incomeTax = calculateIncomeTax(input.taxableIncome, input.isJointAssessment)
  const positiveIncome = input.profit + input.otherIncome
  const businessShare =
    positiveIncome > 0 ? Math.min(1, input.profit / positiveIncome) : 0

  return Math.min(
    measureAmount * tradeTax.incomeTaxCreditFactor,
    tradeTaxAmount,
    incomeTax * businessShare,
  )
}

export function calculateTradeTax(input: TradeTaxInput): TradeTaxResult {
  const addBack = calculateTradeTaxAddBack(input)
  const tradeIncome =
    Math.floor(
      Math.max(0, input.profit + addBack - input.reductions) / tradeTax.roundingStep,
    ) * tradeTax.roundingStep
  const measureAmount =
    Math.max(0, tradeIncome - tradeTax.allowance) * tradeTax.measureRate
  const tradeTaxAmount = (measureAmount * input.assessmentRate) / 100
  const incomeTaxCredit = calculateIncomeTaxCredit(input, measureAmount, tradeTaxAmount)

  return {
    addBack: roundToCents(addBack),
    tradeIncome,
    measureAmount: roundToCents(measureAmount),
    tradeTax: roundToCents(tradeTaxAmount),
    incomeTaxCredit: roundToCents(incomeTaxCredit),
    netBurden: roundToCents(tradeTaxAmount - incomeTaxCredit),
    tradeTaxRatePercent: input.profit > 0 ? (tradeTaxAmount / input.profit) * 100 : 0,
  }
}
