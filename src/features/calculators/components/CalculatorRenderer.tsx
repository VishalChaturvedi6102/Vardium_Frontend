import { Suspense, type ReactNode } from 'react'
import { lazyNamed } from '@/lib/lazyNamed'
import type { FinanceCalculatorId } from '@/types/calculator'

// One lazy page per calculator id. `satisfies` makes a missing or unknown id a compile error.
const calculatorComponents = {
  'brutto-netto': lazyNamed(
    () => import('@/features/calculators/components/GrossToNetCalculator'),
    'GrossToNetCalculator',
  ),
  pendlerpauschale: lazyNamed(
    () => import('@/features/calculators/components/CommuterAllowanceCalculator'),
    'CommuterAllowanceCalculator',
  ),
  bav: lazyNamed(
    () => import('@/features/calculators/components/CompanyPensionCalculator'),
    'CompanyPensionCalculator',
  ),
  'ruerup-steuervorteil': lazyNamed(
    () => import('@/features/calculators/components/BasicPensionCalculator'),
    'BasicPensionCalculator',
  ),
  rentenrechner: lazyNamed(
    () => import('@/features/calculators/components/StatutoryPensionCalculator'),
    'StatutoryPensionCalculator',
  ),
  rentenpunkte: lazyNamed(
    () => import('@/features/calculators/components/PensionPointsCalculator'),
    'PensionPointsCalculator',
  ),
  'riester-rente': lazyNamed(
    () => import('@/features/calculators/components/RiesterCalculator'),
    'RiesterCalculator',
  ),
  witwenrente: lazyNamed(
    () => import('@/features/calculators/components/SurvivorPensionCalculator'),
    'SurvivorPensionCalculator',
  ),
  'gkv-vs-pkv': lazyNamed(
    () => import('@/features/calculators/components/HealthInsuranceCalculator'),
    'HealthInsuranceCalculator',
  ),
  'gkv-vergleich': lazyNamed(
    () => import('@/features/calculators/components/HealthFundComparisonCalculator'),
    'HealthFundComparisonCalculator',
  ),
  fondssparplan: lazyNamed(
    () => import('@/features/calculators/components/SavingsPlanCalculator'),
    'SavingsPlanCalculator',
  ),
  baufinanzierung: lazyNamed(
    () => import('@/features/calculators/components/MortgageCalculator'),
    'MortgageCalculator',
  ),
  privatkredit: lazyNamed(
    () => import('@/features/calculators/components/PersonalLoanCalculator'),
    'PersonalLoanCalculator',
  ),
  arbeitslosengeld: lazyNamed(
    () => import('@/features/calculators/components/UnemploymentBenefitCalculator'),
    'UnemploymentBenefitCalculator',
  ),
  kurzarbeitergeld: lazyNamed(
    () => import('@/features/calculators/components/ShortTimeWorkCalculator'),
    'ShortTimeWorkCalculator',
  ),
  elterngeld: lazyNamed(
    () => import('@/features/calculators/components/ParentalAllowanceCalculator'),
    'ParentalAllowanceCalculator',
  ),
  bafoeg: lazyNamed(
    () => import('@/features/calculators/components/BafoegCalculator'),
    'BafoegCalculator',
  ),
  'bafoeg-rueckzahlung': lazyNamed(
    () => import('@/features/calculators/components/BafoegRepaymentCalculator'),
    'BafoegRepaymentCalculator',
  ),
  grundsicherung: lazyNamed(
    () => import('@/features/calculators/components/BasicIncomeSupportCalculator'),
    'BasicIncomeSupportCalculator',
  ),
  schonvermoegen: lazyNamed(
    () => import('@/features/calculators/components/ProtectedAssetsCalculator'),
    'ProtectedAssetsCalculator',
  ),
  erbschaftsteuer: lazyNamed(
    () => import('@/features/calculators/components/InheritanceTaxCalculator'),
    'InheritanceTaxCalculator',
  ),
  schenkungsteuer: lazyNamed(
    () => import('@/features/calculators/components/GiftTaxCalculator'),
    'GiftTaxCalculator',
  ),
  gewerbesteuer: lazyNamed(
    () => import('@/features/calculators/components/TradeTaxCalculator'),
    'TradeTaxCalculator',
  ),
} satisfies Record<FinanceCalculatorId, unknown>

const isCalculatorId = (value: string): value is FinanceCalculatorId =>
  Object.hasOwn(calculatorComponents, value)

type CalculatorRendererProps = { calculatorId: string; notFound: ReactNode }

export function CalculatorRenderer({ calculatorId, notFound }: CalculatorRendererProps) {
  if (!isCalculatorId(calculatorId)) return notFound

  const Calculator = calculatorComponents[calculatorId]
  return (
    <Suspense fallback={<div className="min-h-[40rem]" aria-hidden />}>
      <Calculator />
    </Suspense>
  )
}
