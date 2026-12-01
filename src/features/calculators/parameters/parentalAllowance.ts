// Parental allowance (Elterngeld) under the BEEG for births in 2026; the planned increase of the
// minimum and maximum amount is not in force yet. Sources: §§ 1, 2, 2a, 2e, 2f BEEG.
export const parentalAllowance = {
  // Replacement rate of the net income before birth, adjusted by 0.1 percentage points per 2 euros
  baseRate: 0.67,
  lowIncomeLimit: 1000,
  highIncomeStart: 1200,
  rateStepAmount: 2,
  rateStep: 0.001,
  minimumRate: 0.65,
  maximumRate: 1,
  // Net income counted at most
  maximumNetIncome: 2770,
  minimumAmount: 300,
  maximumAmount: 1800,
  // Sibling bonus: 10 %, at least 75 euros; multiple births: 300 euros per further child
  siblingBonusRate: 0.1,
  siblingBonusMinimum: 75,
  multipleBirthSurcharge: 300,
  // Sibling bonus: two children under 3 or three children under 6 in the household, newborn included
  siblingsUnder3ForBonus: 1,
  siblingsUnder6ForBonus: 2,
  // Church tax of 8 % of the wage tax; flat social contributions of 9 % + 10 % + 2 % (§ 2f BEEG)
  churchTaxRate: 0.08,
  socialContributionRate: 0.21,
} as const
