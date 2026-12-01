import {
  calculateSolidaritySurcharge,
  calculateTariffTax,
} from '@/features/calculators/engine/incomeTax'
import {
  calculateProvisionAllowance,
  type ProvisionAllowanceInput,
} from '@/features/calculators/engine/provisionAllowance'
import type { TaxClass } from '@/features/calculators/engine/taxClass'
import { defaultTaxYearParameters } from '@/features/calculators/parameters/taxYearParameters'
import type { TaxYearParameters } from '@/features/calculators/parameters/taxYearTypes'

// Port of the BMF Programmablaufplan Lohnsteuer (annual calculation, regular wage only).
export type WageTaxInput = ProvisionAllowanceInput & {
  // Kinderfreibetragszähler as on the payslip (only affects solidarity surcharge and church tax)
  childAllowanceCount: number
  // Lohnsteuer-Freibetrag from the tax card: lowers the taxable income, not the provision base
  annualTaxAllowance?: number
}

export type WageTaxResult = {
  annualWageTax: number
  annualSolidaritySurcharge: number
  // Basis for church tax (Jahreslohnsteuer after child allowances)
  annualChurchTaxBase: number
}

const isSplittingClass = (taxClass: TaxClass): boolean => taxClass === 3
const toCents = (amount: number): number => Math.floor(amount * 100 + 1e-9) / 100

// Arbeitnehmer-Pauschbetrag, Sonderausgaben-Pauschbetrag and Entlastungsbetrag (class II)
function calculateTableAllowance(
  taxClass: TaxClass,
  annualGross: number,
  { wageTaxAllowances }: TaxYearParameters,
): number {
  if (taxClass === 6) return 0
  const employeeLumpSum = Math.min(annualGross, wageTaxAllowances.employeeLumpSum)
  const singleParentRelief = taxClass === 2 ? wageTaxAllowances.singleParentRelief : 0
  return employeeLumpSum + wageTaxAllowances.specialExpensesLumpSum + singleParentRelief
}

// UP5-6: tax on the 1.25 / 0.75 fold income, at least 14 % of the income
function calculateClassFiveSixBase(
  income: number,
  parameters: TaxYearParameters,
): number {
  // The plans of some years round the fold incomes down to full euros, others use them as they are
  const toFoldIncome = parameters.classFiveSixLimits.isFoldIncomeRoundedDown
    ? Math.floor
    : (foldIncome: number) => foldIncome
  const upperTax = calculateTariffTax(toFoldIncome(income * 1.25), parameters)
  const lowerTax = calculateTariffTax(toFoldIncome(income * 0.75), parameters)
  const difference = (upperTax - lowerTax) * 2
  const minimumTax = Math.floor(income * parameters.classFiveSixLimits.minimumTaxRate)
  return minimumTax > difference ? minimumTax : difference
}

// MST5-6
function calculateClassFiveSixTax(
  taxableIncome: number,
  parameters: TaxYearParameters,
): number {
  const limits = parameters.classFiveSixLimits
  if (taxableIncome > limits.second) {
    let tax = calculateClassFiveSixBase(limits.second, parameters)
    if (taxableIncome > limits.third) {
      tax += Math.floor((limits.third - limits.second) * limits.upperRate)
      return tax + Math.floor((taxableIncome - limits.third) * limits.topRate)
    }
    return tax + Math.floor((taxableIncome - limits.second) * limits.upperRate)
  }

  const tax = calculateClassFiveSixBase(taxableIncome, parameters)
  if (taxableIncome <= limits.first) return tax

  const higherTax =
    calculateClassFiveSixBase(limits.first, parameters) +
    Math.floor((taxableIncome - limits.first) * limits.upperRate)
  return higherTax < tax ? higherTax : tax
}

// MLSTJAHR: annual wage tax for the given allowances
function calculateAnnualTax(
  input: WageTaxInput,
  tableAllowance: number,
  provisionAllowance: number,
  parameters: TaxYearParameters,
): number {
  const taxableIncome = Math.max(
    0,
    input.annualGross -
      tableAllowance -
      provisionAllowance -
      (input.annualTaxAllowance ?? 0),
  )
  const splittingFactor = isSplittingClass(input.taxClass) ? 2 : 1
  const income = taxableIncome < 1 ? 0 : Math.floor(taxableIncome / splittingFactor)

  return input.taxClass < 5
    ? calculateTariffTax(income, parameters) * splittingFactor
    : calculateClassFiveSixTax(income, parameters)
}

function calculateChildAllowance(
  taxClass: TaxClass,
  childAllowanceCount: number,
  { wageTaxAllowances }: TaxYearParameters,
): number {
  if (taxClass >= 5) return 0
  const perCount =
    taxClass === 4
      ? wageTaxAllowances.childAllowanceOneParent
      : wageTaxAllowances.childAllowanceBothParents
  return childAllowanceCount * perCount
}

export function calculateAnnualWageTax(
  input: WageTaxInput,
  parameters: TaxYearParameters = defaultTaxYearParameters,
): WageTaxResult {
  const tableAllowance = calculateTableAllowance(
    input.taxClass,
    input.annualGross,
    parameters,
  )
  const provisionAllowance = calculateProvisionAllowance(input, parameters)
  const annualWageTax = calculateAnnualTax(
    input,
    tableAllowance,
    provisionAllowance,
    parameters,
  )

  const childAllowance = calculateChildAllowance(
    input.taxClass,
    input.childAllowanceCount,
    parameters,
  )
  const annualChurchTaxBase =
    childAllowance > 0
      ? calculateAnnualTax(
          input,
          tableAllowance + childAllowance,
          provisionAllowance,
          parameters,
        )
      : annualWageTax

  return {
    annualWageTax,
    annualSolidaritySurcharge: calculateSolidaritySurcharge(
      annualChurchTaxBase,
      isSplittingClass(input.taxClass),
      parameters,
    ),
    annualChurchTaxBase,
  }
}

// Monthly share of an annual amount, rounded down to cents (UPANTEIL)
export const toMonthlyShare = (annualAmount: number): number => toCents(annualAmount / 12)
