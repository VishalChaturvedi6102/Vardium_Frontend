import type { TaxClass } from '@/features/calculators/engine/taxClass'
import { getTaxYearParameters } from '@/features/calculators/parameters/taxYearParameters'
import type { TaxYear } from '@/features/calculators/parameters/taxYearTypes'
import {
  calculateAnnualWageTax,
  toMonthlyShare,
} from '@/features/calculators/engine/wageTax'

// Test support: a reference case from the BMF's official interface (see scripts/bmfClient.mjs),
// amounts in cents, monthly wage period (LZZ = 2). Optional fields exist in the extended set only.
export type BmfCase = {
  stkl: number
  re4: number
  kvz: number
  pvz: number
  pva: number
  pvs: number
  zkf: number
  r: number
  lstlzz: number
  solzlzz: number
  bk: number
  lzzfreib?: number
  pkv?: number
  pkpv?: number
  pkpvagz?: number
  krv?: number
  alv?: number
}

export type BmfOutput = 'lstlzz' | 'solzlzz' | 'bk'

const toCents = (euros: number): number => Math.round(euros * 100)
const fromCents = (cents = 0): number => cents / 100

function calculateWithEngine(
  testCase: BmfCase,
  taxYear: TaxYear,
): Record<BmfOutput, number> {
  const annual = calculateAnnualWageTax(
    {
      annualGross: fromCents(testCase.re4 * 12),
      taxClass: testCase.stkl as TaxClass,
      childAllowanceCount: testCase.zkf,
      // PVZ = 1: childless surcharge; otherwise PVA discounts start with the second child
      childrenCount: testCase.pvz === 1 ? 0 : testCase.pva + 1,
      healthAdditionalRatePercent: testCase.kvz,
      isSaxony: testCase.pvs === 1,
      annualTaxAllowance: fromCents((testCase.lzzfreib ?? 0) * 12),
      privateHealthInsurance: testCase.pkv
        ? {
            monthlyPremium: fromCents(testCase.pkpv),
            monthlyEmployerSubsidy: testCase.pkv === 2 ? fromCents(testCase.pkpvagz) : 0,
          }
        : undefined,
      isExemptFromPensionInsurance: testCase.krv === 1,
      isExemptFromUnemploymentInsurance: testCase.alv === 1,
    },
    getTaxYearParameters(taxYear),
  )

  return {
    lstlzz: toCents(toMonthlyShare(annual.annualWageTax)),
    solzlzz: toCents(toMonthlyShare(annual.annualSolidaritySurcharge)),
    bk: testCase.r > 0 ? toCents(toMonthlyShare(annual.annualChurchTaxBase)) : 0,
  }
}

const describeCase = (testCase: BmfCase): string =>
  `class ${testCase.stkl}, ${testCase.re4 / 100} €/month, KVZ ${testCase.kvz}, PVZ ${testCase.pvz}, PVA ${testCase.pva}, Sachsen ${testCase.pvs}, ZKF ${testCase.zkf}, Freibetrag ${fromCents(testCase.lzzfreib)}, PKV ${testCase.pkv ?? 0} ${fromCents(testCase.pkpv)}/${fromCents(testCase.pkpvagz)}, KRV ${testCase.krv ?? 0}, ALV ${testCase.alv ?? 0}`

// Human-readable list of every case where the engine differs from the BMF (empty = all match).
export const findBmfMismatches = (
  cases: BmfCase[],
  output: BmfOutput,
  taxYear: TaxYear = 2026,
): string[] =>
  cases.flatMap((testCase) => {
    const actual = calculateWithEngine(testCase, taxYear)[output]
    return actual === testCase[output]
      ? []
      : [`${describeCase(testCase)}: BMF ${testCase[output]}, ours ${actual}`]
  })
