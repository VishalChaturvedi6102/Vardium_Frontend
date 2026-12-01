// Grundsicherungsgeld (formerly Bürgergeld), SGB II, as in force since 1 July 2026. Regelbedarfe are
// the 2026 values (unchanged by the reform); the 2027 values are not set yet. Sources: Bundesregierung,
// §§ 11b, 12, 21 SGB II on gesetze-im-internet.de. Verify against the 2027 ordinance in January.
export const regelbedarf = {
  adult: 563,
  partner: 506,
  child14to17: 471,
  child6to13: 390,
  childUnder6: 357,
} as const

export const additionalNeeds = {
  // Share of the Regelbedarf (§ 21 Abs. 2 and 3 SGB II)
  pregnancy: 0.17,
  singleParentHigh: 0.36,
  singleParentPerChild: 0.12,
  singleParentMaximum: 0.6,
  // "One child under 7" or "two or three children under 16" earns the high rate
  singleParentYoungChildAge: 7,
  singleParentSchoolAge: 16,
} as const

// Earned income allowance on the gross income (§ 11b Abs. 2 and 3 SGB II)
export const earnedIncomeAllowance = {
  basic: 100,
  firstBandEnd: 520,
  firstBandRate: 0.2,
  secondBandEnd: 1000,
  secondBandRate: 0.3,
  thirdBandRate: 0.1,
  thirdBandEnd: 1200,
  thirdBandEndWithChild: 1500,
} as const

// Asset allowance per person by age (§ 12 Abs. 2 SGB II). The statute names "Lebensjahre"; this
// treats them as completed years of age: the higher amount applies from the 30th birthday etc.
export const assetAllowance = {
  steps: [
    { fromAge: 50, amount: 20_000 },
    { fromAge: 40, amount: 12_500 },
    { fromAge: 30, amount: 10_000 },
  ],
  base: 5000,
} as const
