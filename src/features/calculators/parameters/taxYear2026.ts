// Official 2026 values. Yearly update: add taxYear20XX.ts and switch the imports in the engines.
// Sources: BMF Programmablaufplan Lohnsteuer 2026 (12.11.2025), SV-Rechengrößenverordnung 2026,
// § 32a, § 10 Abs. 3, § 3 Nr. 63 EStG. Verify every value again before each release.
export const TAX_YEAR = 2026

export const capitalGainsTax = {
  flatTaxRate: 0.25,
  solidaritySurchargeRate: 0.055,
  savingsAllowance: 1000,
  equityFundPartialExemption: 0.3,
} as const

// Income tax tariff § 32a EStG (as used in the wage-tax procedure)
export const incomeTaxTariff = {
  basicAllowance: 12348,
  zoneTwoStart: 17799,
  zoneThreeStart: 69878,
  zoneFourStart: 277825,
  zoneOneFactor: 914.51,
  zoneOneConstant: 1400,
  zoneTwoFactor: 173.1,
  zoneTwoConstant: 2397,
  zoneTwoBase: 1034.87,
  zoneThreeRate: 0.42,
  zoneThreeSubtrahend: 11135.63,
  zoneFourRate: 0.45,
  zoneFourSubtrahend: 19470.38,
} as const

export const solidaritySurcharge = {
  rate: 0.055,
  phaseInRate: 0.119,
  exemptionLimit: 20350,
} as const

// Wage tax classes V / VI (§ 39b Abs. 2 Satz 7 EStG)
export const classFiveSixLimits = {
  first: 14071,
  second: 34939,
  third: 222260,
  upperRate: 0.42,
  topRate: 0.45,
  minimumTaxRate: 0.14,
  isFoldIncomeRoundedDown: true,
} as const

export const wageTaxAllowances = {
  employeeLumpSum: 1230,
  specialExpensesLumpSum: 36,
  singleParentRelief: 4260,
  childAllowanceBothParents: 9756,
  childAllowanceOneParent: 4878,
  provisionCeiling: 1900,
} as const

export const socialSecurity = {
  pensionUnemploymentCeilingYear: 101_400,
  healthCareCeilingYear: 69_750,
  mandatoryHealthInsuranceLimitYear: 77_400,
  pensionEmployeeRate: 0.093,
  unemploymentEmployeeRate: 0.013,
  healthGeneralRate: 0.146,
  // Reduced rate (14 % / 2) used for the wage-tax provision allowance
  healthProvisionBaseRate: 0.07,
  careEmployeeRate: 0.018,
  careEmployeeRateSaxony: 0.023,
  // Employer shares: pension, unemployment and health are split equally; care differs in Saxony
  pensionEmployerRate: 0.093,
  unemploymentEmployerRate: 0.013,
  careEmployerRate: 0.018,
  careEmployerRateSaxony: 0.013,
  careChildlessSurcharge: 0.006,
  careChildlessSurchargeMinAge: 23,
  careDiscountPerChild: 0.0025,
  careMaxDiscountedChildren: 4,
  averageHealthAdditionalRatePercent: 2.9,
} as const

// Entfernungspauschale (§ 9 Abs. 1 Nr. 4 EStG): from 2026 the higher rate counts from the first km.
// The cap applies unless the own car is used.
export const commuterAllowance = {
  shortDistanceKm: 20,
  shortDistanceRate: 0.38,
  longDistanceRate: 0.38,
  maximumWithoutOwnCar: 4500,
} as const

export const companyPension = {
  taxFreeShareOfCeiling: 0.08,
  socialSecurityFreeShareOfCeiling: 0.04,
  mandatoryEmployerSubsidyPercent: 15,
} as const

export const basicPension = {
  deductionCapSingle: 30_826,
  deductionCapJoint: 61_652,
} as const

// Company car (§ 6 Abs. 1 Nr. 4 EStG, 1 % method) for cars acquired after 30 June 2025.
// Rates are shares of the gross list price per month; commute is per km of the one-way distance.
export const companyCarBenefit = {
  listPriceRoundingStep: 100,
  electricListPriceLimit: 100_000,
  combustion: { privateUseRate: 0.01, commuteRatePerKm: 0.0003 },
  // Plug-in hybrids (at least 80 km electric range or at most 50 g CO2/km) and electric cars above the limit
  hybrid: { privateUseRate: 0.005, commuteRatePerKm: 0.00015 },
  electric: { privateUseRate: 0.0025, commuteRatePerKm: 0.000075 },
} as const
