import { calculateIncomeTax } from '@/features/calculators/engine/incomeTax'
import { roundToCents } from '@/features/calculators/engine/socialSecurity'
import { riester } from '@/features/calculators/parameters/riester'
import { defaultTaxYearParameters } from '@/features/calculators/parameters/taxYearParameters'

export type RiesterInput = {
  // Income subject to social security in the previous year
  annualGross: number
  childrenBorn2007OrEarlier: number
  childrenBorn2008OrLater: number
}

export type RiesterResult = {
  allowances: number
  // Own contribution needed for the full allowance
  ownContribution: number
  // Own contribution plus allowances
  totalContribution: number
  // Tax advantage on top of the allowances (Günstigerprüfung by the tax office)
  additionalTaxBenefit: number
  // Own contribution minus the additional tax benefit
  netCost: number
}

const calculateAllowances = (input: RiesterInput): number =>
  riester.basicAllowance +
  input.childrenBorn2007OrEarlier * riester.childAllowanceBorn2007OrEarlier +
  input.childrenBorn2008OrLater * riester.childAllowanceBorn2008OrLater

// 4 % of the income minus the allowances, at least 60 € and at most up to the 2,100 € ceiling.
function calculateOwnContribution(annualGross: number, allowances: number): number {
  const required = riester.minimumContributionRate * annualGross - allowances
  const ceiling = riester.maximumTotalContribution - allowances
  return Math.max(
    0,
    Math.min(Math.max(required, riester.minimumContributionAmount), ceiling),
  )
}

// Taxable income estimated from the gross with the lump sums for work-related expenses and special expenses
function estimateTaxableIncome(annualGross: number): number {
  const { employeeLumpSum, specialExpensesLumpSum } =
    defaultTaxYearParameters.wageTaxAllowances
  return Math.max(0, annualGross - employeeLumpSum - specialExpensesLumpSum)
}

export function calculateRiester(input: RiesterInput): RiesterResult {
  const allowances = calculateAllowances(input)
  const ownContribution = roundToCents(
    calculateOwnContribution(input.annualGross, allowances),
  )
  const totalContribution = ownContribution + allowances

  const taxableIncome = estimateTaxableIncome(input.annualGross)
  const taxReduction =
    calculateIncomeTax(taxableIncome, false) -
    calculateIncomeTax(Math.max(0, taxableIncome - totalContribution), false)
  const additionalTaxBenefit = Math.max(0, taxReduction - allowances)

  return {
    allowances,
    ownContribution,
    totalContribution,
    additionalTaxBenefit,
    netCost: ownContribution - additionalTaxBenefit,
  }
}
