import { calculateBenefitNetPay } from '@/features/calculators/engine/benefitNetPay'
import { roundToCents } from '@/features/calculators/engine/socialSecurity'
import type { TaxClass } from '@/features/calculators/engine/taxClass'
import {
  benefitRates,
  shortTimeWorkAllowance,
} from '@/features/calculators/parameters/unemploymentBenefit'

export type ShortTimeWorkInput = {
  // Gross pay without the loss of work (Soll-Entgelt)
  targetGross: number
  // Gross pay actually earned in the month (Ist-Entgelt)
  actualGross: number
  taxClass: TaxClass
  hasChild: boolean
}

export type ShortTimeWorkResult = {
  targetNetPay: number
  actualNetPay: number
  netDifference: number
  monthlyAmount: number
}

const roundUpToStep = (amount: number): number =>
  Math.ceil(amount / shortTimeWorkAllowance.roundingStep) *
  shortTimeWorkAllowance.roundingStep

// 60 % (67 % with a child) of the difference between the net pay of the target and the actual pay
export function calculateShortTimeWorkAllowance(
  input: ShortTimeWorkInput,
): ShortTimeWorkResult {
  const targetNetPay = calculateBenefitNetPay(
    roundUpToStep(input.targetGross),
    input.taxClass,
  )
  const actualNetPay = calculateBenefitNetPay(
    roundUpToStep(input.actualGross),
    input.taxClass,
  )
  const netDifference = Math.max(0, targetNetPay - actualNetPay)
  const rate = input.hasChild ? benefitRates.increased : benefitRates.standard

  return {
    targetNetPay,
    actualNetPay,
    netDifference: roundToCents(netDifference),
    monthlyAmount: roundToCents(netDifference * rate),
  }
}
