import * as taxYear2025 from '@/features/calculators/parameters/taxYear2025'
import * as taxYear2026 from '@/features/calculators/parameters/taxYear2026'
import type {
  TaxYear,
  TaxYearParameters,
} from '@/features/calculators/parameters/taxYearTypes'

export const DEFAULT_TAX_YEAR: TaxYear = 2026

// Yearly update: add taxYear20XX.ts, list it here and add the year to TaxYear.
const parametersByYear: Record<TaxYear, TaxYearParameters> = {
  2025: {
    year: 2025,
    incomeTaxTariff: taxYear2025.incomeTaxTariff,
    solidaritySurcharge: taxYear2025.solidaritySurcharge,
    classFiveSixLimits: taxYear2025.classFiveSixLimits,
    wageTaxAllowances: taxYear2025.wageTaxAllowances,
    socialSecurity: taxYear2025.socialSecurity,
    commuterAllowance: taxYear2025.commuterAllowance,
    companyPension: taxYear2025.companyPension,
    provisionAllowance: taxYear2025.provisionAllowance,
  },
  2026: {
    year: 2026,
    incomeTaxTariff: taxYear2026.incomeTaxTariff,
    solidaritySurcharge: taxYear2026.solidaritySurcharge,
    classFiveSixLimits: taxYear2026.classFiveSixLimits,
    wageTaxAllowances: taxYear2026.wageTaxAllowances,
    socialSecurity: taxYear2026.socialSecurity,
    commuterAllowance: taxYear2026.commuterAllowance,
    companyPension: taxYear2026.companyPension,
    provisionAllowance: { method: 'withUnemploymentInsurance' },
  },
}

export const getTaxYearParameters = (
  taxYear: TaxYear = DEFAULT_TAX_YEAR,
): TaxYearParameters => parametersByYear[taxYear]

export const defaultTaxYearParameters = getTaxYearParameters()
