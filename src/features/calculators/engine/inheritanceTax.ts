import { roundToCents } from '@/features/calculators/engine/socialSecurity'
import {
  inheritanceTax,
  relationshipRules,
  type InheritanceTaxClass,
} from '@/features/calculators/parameters/inheritanceTax'

export type AcquisitionType = 'inheritance' | 'gift'
export type InheritanceRelationship = keyof typeof relationshipRules

export type InheritanceTaxInput = {
  type: AcquisitionType
  relationship: InheritanceRelationship
  // Value of everything acquired, real estate at its tax value
  assetValue: number
  debts: number
  // Part of the acquired assets that is household goods
  householdGoodsValue: number
  // Part of the acquired assets that is the family home
  familyHomeValue: number
  familyHomeAreaSqm: number
  // Inheritance only: the home is lived in by the heir for ten years
  isFamilyHomeKept: boolean
  // Taxable acquisitions from the same person within the last ten years
  previousAcquisitions: number
  // Inheritance only
  heirAge: number
  // Inheritance only: capital value of survivor benefits that are not subject to inheritance tax
  spousePensionCapital: number
}

export type InheritanceTaxResult = {
  taxClass: InheritanceTaxClass
  exemptAmount: number
  allowance: number
  // Including earlier acquisitions, rounded down to full 100 euros
  taxableAmount: number
  tax: number
  // Tax in percent of the acquisition after exemptions and debts
  taxRatePercent: number
  amountAfterTax: number
}

const roundDownToStep = (amount: number): number =>
  Math.floor(amount / inheritanceTax.roundingStep) * inheritanceTax.roundingStep

// Tax of a taxable amount; just above a bracket limit the extra tax is limited (§ 19 Abs. 3).
export function calculateInheritanceTaxAmount(
  taxableAmount: number,
  taxClass: InheritanceTaxClass,
): number {
  const { rateBrackets } = inheritanceTax
  const index = rateBrackets.findIndex((bracket) => taxableAmount <= bracket.upTo)
  const bracket = rateBrackets[index]
  const regularTax = (taxableAmount * bracket[taxClass]) / 100
  if (index === 0) return regularTax

  const lowerBracket = rateBrackets[index - 1]
  const share =
    bracket[taxClass] <= 30
      ? inheritanceTax.transitionShareUpTo30Percent
      : inheritanceTax.transitionShareAbove30Percent
  const limitedTax =
    (lowerBracket.upTo * lowerBracket[taxClass]) / 100 +
    share * (taxableAmount - lowerBracket.upTo)
  return Math.min(regularTax, limitedTax)
}

function calculateFamilyHomeExemption(input: InheritanceTaxInput): number {
  if (input.type === 'inheritance' && !input.isFamilyHomeKept) return 0
  if (input.relationship === 'spouse') return input.familyHomeValue
  // Children inherit the family home exempt up to 200 m² of living area
  if (input.type === 'gift' || input.relationship !== 'child') return 0

  const areaShare = Math.min(
    1,
    inheritanceTax.familyHomeChildAreaLimit / input.familyHomeAreaSqm,
  )
  return input.familyHomeValue * areaShare
}

// Personal allowance plus, for inheritances, the special pension allowance of a spouse or child
function calculateAllowance(input: InheritanceTaxInput): number {
  const personalAllowance = relationshipRules[input.relationship][input.type].allowance
  if (input.type === 'gift') return personalAllowance

  if (input.relationship === 'spouse') {
    return (
      personalAllowance +
      Math.max(0, inheritanceTax.spousePensionAllowance - input.spousePensionCapital)
    )
  }
  if (input.relationship !== 'child') return personalAllowance

  const ageStep = inheritanceTax.childPensionAllowances.find(
    (step) => input.heirAge <= step.maxAge,
  )
  return personalAllowance + (ageStep?.amount ?? 0)
}

export function calculateInheritanceTax(
  input: InheritanceTaxInput,
): InheritanceTaxResult {
  const taxClass = relationshipRules[input.relationship][input.type].taxClass
  const householdGoodsLimit =
    taxClass === 'I'
      ? inheritanceTax.householdGoodsClassI
      : inheritanceTax.householdGoodsOtherClasses
  const exemptAmount =
    Math.min(input.householdGoodsValue, householdGoodsLimit) +
    calculateFamilyHomeExemption(input)
  const funeralLumpSum = input.type === 'inheritance' ? inheritanceTax.funeralLumpSum : 0
  const acquisition = Math.max(
    0,
    input.assetValue - exemptAmount - input.debts - funeralLumpSum,
  )

  const allowance = calculateAllowance(input)
  const taxableAmount = roundDownToStep(
    Math.max(0, input.previousAcquisitions + acquisition - allowance),
  )
  const previousTaxableAmount = roundDownToStep(
    Math.max(0, input.previousAcquisitions - allowance),
  )
  // Earlier acquisitions are added, the tax already due on them is deducted (§ 14)
  const taxOnTotal = calculateInheritanceTaxAmount(taxableAmount, taxClass)
  const taxOnPrevious = calculateInheritanceTaxAmount(previousTaxableAmount, taxClass)
  const additionalTax = Math.max(0, taxOnTotal - taxOnPrevious)
  const tax =
    input.previousAcquisitions > 0
      ? Math.min(additionalTax, acquisition * inheritanceTax.maximumShareOfAcquisition)
      : additionalTax

  return {
    taxClass,
    exemptAmount: roundToCents(exemptAmount),
    allowance,
    taxableAmount,
    tax: roundToCents(tax),
    taxRatePercent: acquisition > 0 ? (tax / acquisition) * 100 : 0,
    amountAfterTax: roundToCents(input.assetValue - input.debts - tax),
  }
}
