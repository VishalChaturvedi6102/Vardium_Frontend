import type {
  TaxYearParameters,
  ProvisionAllowanceRules,
} from '@/features/calculators/parameters/taxYearTypes'

// Official 2025 values: BMF Programmablaufplan Lohnsteuer 2025 (amended version after the
// Steuerfortentwicklungsgesetz), § 32a EStG, SV-Rechengrößenverordnung 2025. Every value is
// checked against the BMF's own calculation interface (see wageTax2025.bmf.test.ts).
export const incomeTaxTariff: TaxYearParameters['incomeTaxTariff'] = {
  basicAllowance: 12096,
  zoneTwoStart: 17443,
  zoneThreeStart: 68480,
  zoneFourStart: 277825,
  zoneOneFactor: 932.3,
  zoneOneConstant: 1400,
  zoneTwoFactor: 176.64,
  zoneTwoConstant: 2397,
  zoneTwoBase: 1015.13,
  zoneThreeRate: 0.42,
  zoneThreeSubtrahend: 10911.92,
  zoneFourRate: 0.45,
  zoneFourSubtrahend: 19246.67,
}

export const solidaritySurcharge: TaxYearParameters['solidaritySurcharge'] = {
  rate: 0.055,
  phaseInRate: 0.119,
  exemptionLimit: 19950,
}

// Wage tax classes V / VI (§ 39b Abs. 2 Satz 7 EStG)
export const classFiveSixLimits: TaxYearParameters['classFiveSixLimits'] = {
  first: 13785,
  second: 34240,
  third: 222260,
  upperRate: 0.42,
  topRate: 0.45,
  minimumTaxRate: 0.14,
  isFoldIncomeRoundedDown: false,
}

export const wageTaxAllowances: TaxYearParameters['wageTaxAllowances'] = {
  employeeLumpSum: 1230,
  specialExpensesLumpSum: 36,
  singleParentRelief: 4260,
  childAllowanceBothParents: 9600,
  childAllowanceOneParent: 4800,
  provisionCeiling: 1900,
}

export const socialSecurity: TaxYearParameters['socialSecurity'] = {
  pensionUnemploymentCeilingYear: 96_600,
  healthCareCeilingYear: 66_150,
  mandatoryHealthInsuranceLimitYear: 73_800,
  pensionEmployeeRate: 0.093,
  unemploymentEmployeeRate: 0.013,
  healthGeneralRate: 0.146,
  healthProvisionBaseRate: 0.07,
  careEmployeeRate: 0.018,
  careEmployeeRateSaxony: 0.023,
  pensionEmployerRate: 0.093,
  unemploymentEmployerRate: 0.013,
  careEmployerRate: 0.018,
  careEmployerRateSaxony: 0.013,
  careChildlessSurcharge: 0.006,
  careChildlessSurchargeMinAge: 23,
  careDiscountPerChild: 0.0025,
  careMaxDiscountedChildren: 4,
  averageHealthAdditionalRatePercent: 2.5,
}

export const commuterAllowance: TaxYearParameters['commuterAllowance'] = {
  shortDistanceKm: 20,
  shortDistanceRate: 0.3,
  longDistanceRate: 0.38,
  maximumWithoutOwnCar: 4500,
}

export const companyPension: TaxYearParameters['companyPension'] = {
  taxFreeShareOfCeiling: 0.08,
  socialSecurityFreeShareOfCeiling: 0.04,
  mandatoryEmployerSubsidyPercent: 15,
}

export const provisionAllowance: ProvisionAllowanceRules = {
  method: 'minimumProvision',
  minimumRate: 0.12,
  ceiling: 1900,
  ceilingClassThree: 3000,
  employerAdditionalRate: 0.0125,
}
