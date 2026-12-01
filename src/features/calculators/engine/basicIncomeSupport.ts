import { calculateProtectedAssets } from '@/features/calculators/engine/protectedAssets'
import { roundToCents } from '@/features/calculators/engine/socialSecurity'
import {
  additionalNeeds,
  earnedIncomeAllowance,
  regelbedarf,
} from '@/features/calculators/parameters/basicIncomeSupport'

export type HouseholdType = 'single' | 'singleParent' | 'couple'

export type BasicIncomeSupportInput = {
  householdType: HouseholdType
  age: number
  partnerAge?: number
  childrenUnder6: number
  children6to13: number
  children14to17: number
  // Single parents only: children under 7 and under 16 for the additional need
  childrenUnder7: number
  childrenUnder16: number
  isPregnant: boolean
  // Rent plus heating that the job centre recognises
  housingCosts: number
  monthlyGrossEarnings: number
  monthlyNetEarnings: number
  // Other income such as child benefit, maintenance or pensions
  otherIncome: number
  assets: number
}

export type BasicIncomeSupportResult = {
  regelbedarf: number
  additionalNeeds: number
  housingCosts: number
  totalNeed: number
  countedIncome: number
  monthlyBenefit: number
  // Assets above the allowance: no benefit until they are used up
  excessAssets: number
  assetAllowance: number
}

const countChildren = (input: BasicIncomeSupportInput): number =>
  input.childrenUnder6 + input.children6to13 + input.children14to17

function calculateRegelbedarf(input: BasicIncomeSupportInput): number {
  const adults =
    input.householdType === 'couple' ? 2 * regelbedarf.partner : regelbedarf.adult
  return (
    adults +
    input.childrenUnder6 * regelbedarf.childUnder6 +
    input.children6to13 * regelbedarf.child6to13 +
    input.children14to17 * regelbedarf.child14to17
  )
}

// § 21 Abs. 3 SGB II: 36 % for one child under 7 or two or three children under 16, otherwise
// 12 % per child, at most 60 %
function calculateSingleParentNeed(input: BasicIncomeSupportInput): number {
  const hasHighRate =
    input.childrenUnder7 === 1 ||
    input.childrenUnder16 === 2 ||
    input.childrenUnder16 === 3
  const rate = hasHighRate
    ? additionalNeeds.singleParentHigh
    : Math.min(
        additionalNeeds.singleParentMaximum,
        countChildren(input) * additionalNeeds.singleParentPerChild,
      )
  return regelbedarf.adult * rate
}

function calculateAdditionalNeeds(input: BasicIncomeSupportInput): number {
  const pregnancy = input.isPregnant
    ? (input.householdType === 'couple' ? regelbedarf.partner : regelbedarf.adult) *
      additionalNeeds.pregnancy
    : 0
  const singleParent =
    input.householdType === 'singleParent' ? calculateSingleParentNeed(input) : 0
  return pregnancy + singleParent
}

// § 11b Abs. 2 and 3 SGB II: 100 € plus 20 %, 30 % and 10 % of the gross earnings in three bands
export function calculateEarnedIncomeAllowance(
  grossEarnings: number,
  hasChildren: boolean,
): number {
  const allowance = earnedIncomeAllowance
  if (grossEarnings <= 0) return 0

  const band = (from: number, to: number) =>
    Math.max(0, Math.min(grossEarnings, to) - from)
  const thirdBandEnd = hasChildren
    ? allowance.thirdBandEndWithChild
    : allowance.thirdBandEnd
  return (
    allowance.basic +
    allowance.firstBandRate * band(allowance.basic, allowance.firstBandEnd) +
    allowance.secondBandRate * band(allowance.firstBandEnd, allowance.secondBandEnd) +
    allowance.thirdBandRate * band(allowance.secondBandEnd, thirdBandEnd)
  )
}

export function calculateBasicIncomeSupport(
  input: BasicIncomeSupportInput,
): BasicIncomeSupportResult {
  const regelbedarfAmount = calculateRegelbedarf(input)
  const additionalNeedsAmount = calculateAdditionalNeeds(input)
  const totalNeed = regelbedarfAmount + additionalNeedsAmount + input.housingCosts

  const earnedAllowance = calculateEarnedIncomeAllowance(
    input.monthlyGrossEarnings,
    countChildren(input) > 0,
  )
  const countedIncome =
    Math.max(0, input.monthlyNetEarnings - earnedAllowance) + input.otherIncome

  const protectedAssets = calculateProtectedAssets({
    age: input.age,
    partnerAge: input.householdType === 'couple' ? input.partnerAge : undefined,
    childrenCount: countChildren(input),
    assets: input.assets,
  })

  return {
    regelbedarf: roundToCents(regelbedarfAmount),
    additionalNeeds: roundToCents(additionalNeedsAmount),
    housingCosts: input.housingCosts,
    totalNeed: roundToCents(totalNeed),
    countedIncome: roundToCents(countedIncome),
    monthlyBenefit: roundToCents(Math.max(0, totalNeed - countedIncome)),
    excessAssets: protectedAssets.excessAssets,
    assetAllowance: protectedAssets.totalAllowance,
  }
}
