import type {
  classFiveSixLimits,
  commuterAllowance,
  companyPension,
  incomeTaxTariff,
  socialSecurity,
  solidaritySurcharge,
  wageTaxAllowances,
} from '@/features/calculators/parameters/taxYear2026'

// The year files declare literal numbers (`as const`); parameter sets of other years only need numbers.
type Widened<Parameters> = {
  -readonly [Key in keyof Parameters]: Parameters[Key] extends number
    ? number
    : Parameters[Key] extends boolean
      ? boolean
      : Parameters[Key]
}

export type TaxYear = 2025 | 2026

// How the wage-tax procedure of the year builds the Vorsorgepauschale (provision allowance)
export type ProvisionAllowanceRules =
  // 2026: pension share plus unemployment, health and care contributions under one ceiling
  | { method: 'withUnemploymentInsurance' }
  // 2025: pension share plus a minimum provision, compared with health and care contributions
  | {
      method: 'minimumProvision'
      minimumRate: number
      ceiling: number
      ceilingClassThree: number
      // Fixed additional contribution rate of the employer share (half of the average)
      employerAdditionalRate: number
    }

export type TaxYearParameters = {
  year: TaxYear
  incomeTaxTariff: Widened<typeof incomeTaxTariff>
  solidaritySurcharge: Widened<typeof solidaritySurcharge>
  classFiveSixLimits: Widened<typeof classFiveSixLimits>
  wageTaxAllowances: Widened<typeof wageTaxAllowances>
  socialSecurity: Widened<typeof socialSecurity>
  commuterAllowance: Widened<typeof commuterAllowance>
  companyPension: Widened<typeof companyPension>
  provisionAllowance: ProvisionAllowanceRules
}
