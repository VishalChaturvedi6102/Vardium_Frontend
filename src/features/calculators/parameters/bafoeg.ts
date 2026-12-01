// BAföG for universities as in force in November 2026 (§§ 13, 13a, 17, 18, 21, 23, 25, 29 BAföG,
// FAQ of the Studierendenwerke, Stand Januar 2026). The planned rise of the housing allowance to
// 440 € (cabinet decision of 12 August 2026) is not in force and not included.
export const bafoeg = {
  basicNeed: 475,
  housing: { withParents: 59, ownHome: 380 },
  // Health and care insurance supplements (§ 13a); family insurance has none
  insuranceSupplement: {
    family: 0,
    student: 102 + 35,
    voluntary: 185 + 48,
    private: 102 + 35,
  },
  // Monthly supplement per child under 14, paid as grant only
  childcareSupplement: 160,
  // Half of the support at universities is an interest-free loan (§ 17 Abs. 2)
  loanShare: 0.5,
  parents: {
    // Monthly allowances on the parents' income (§ 25)
    allowanceMarried: 2540,
    allowanceSingle: 1690,
    allowancePerOtherChild: 770,
    // Of the income above the allowance, 50 % is exempt plus 5 % per child with an allowance
    offsetRate: 0.5,
    offsetRateReductionPerChild: 0.05,
  },
  // Social contribution lump sum on income (§ 21 Abs. 2 Nr. 1), per working person
  socialFlatRate: 0.223,
  socialFlatCeilingPerPerson: 17_200,
  // Own gross income that does not reduce the support (Minijob limit 2026)
  ownIncomeFreeGross: 603,
  assetAllowance: { under30: 15_000, from30: 45_000 },
  // Assets above the allowance count over the twelve months of an approval period
  approvalPeriodMonths: 12,
} as const

// Repayment of the loan (§ 18 BAföG)
export const bafoegRepayment = {
  minimumInstalment: 130,
  // Remaining debt is waived after 77 instalments of 130 €, which caps the repayment at 10,010 €
  maximumRepayment: 10_010,
  yearsUntilStart: 5,
} as const

// Discount for early repayment (DarlehensV 2022, Anlage zu § 6 Abs. 1): percent of the amount paid
// off by upper limit of that amount. A partial payment needs at least 500 € (§ 6 Abs. 3).
export const bafoegEarlyRepayment = {
  minimumPartialPayment: 500,
  steps: [
    { upTo: 500, percent: 5.0 },
    { upTo: 1_000, percent: 6.0 },
    { upTo: 1_500, percent: 7.0 },
    { upTo: 2_000, percent: 8.0 },
    { upTo: 2_500, percent: 9.0 },
    { upTo: 3_000, percent: 9.5 },
    { upTo: 3_500, percent: 10.5 },
    { upTo: 4_000, percent: 11.5 },
    { upTo: 4_500, percent: 12.0 },
    { upTo: 5_000, percent: 13.0 },
    { upTo: 5_500, percent: 14.0 },
    { upTo: 6_000, percent: 14.5 },
    { upTo: 6_500, percent: 15.5 },
    { upTo: 7_000, percent: 16.0 },
    { upTo: 7_500, percent: 17.0 },
    { upTo: 8_000, percent: 18.0 },
    { upTo: 8_500, percent: 18.5 },
    { upTo: 9_000, percent: 19.5 },
    { upTo: 9_500, percent: 20.0 },
    { upTo: 10_000, percent: 21.0 },
    { upTo: 10_500, percent: 21.5 },
    { upTo: 11_000, percent: 22.0 },
    { upTo: 11_500, percent: 23.0 },
    { upTo: 12_000, percent: 23.5 },
    { upTo: 12_500, percent: 24.5 },
    { upTo: 13_000, percent: 25.0 },
    { upTo: 13_500, percent: 25.5 },
    { upTo: 14_000, percent: 26.5 },
    { upTo: 14_500, percent: 27.0 },
    { upTo: 15_000, percent: 27.5 },
    { upTo: 15_500, percent: 28.5 },
    { upTo: 16_000, percent: 29.0 },
    { upTo: 16_500, percent: 29.5 },
    { upTo: 17_000, percent: 30.0 },
    { upTo: 17_500, percent: 31.0 },
    { upTo: 18_000, percent: 31.5 },
    { upTo: 18_500, percent: 32.0 },
    { upTo: 19_000, percent: 32.5 },
    { upTo: 19_500, percent: 33.0 },
    { upTo: 20_000, percent: 33.5 },
    { upTo: 20_500, percent: 34.5 },
    { upTo: 21_000, percent: 35.0 },
    { upTo: 21_500, percent: 35.5 },
    { upTo: 22_000, percent: 36.0 },
    { upTo: 22_500, percent: 36.5 },
    { upTo: 23_000, percent: 37.0 },
    { upTo: 23_500, percent: 37.5 },
    { upTo: Number.POSITIVE_INFINITY, percent: 38.0 },
  ],
} as const
