// Widow's and widower's pension (§§ 46, 67, 97 SGB VI). Amounts follow the pension value, see
// statutoryPension.ts.
export const survivorPension = {
  // Rentenartfaktor after the first three months (§ 67 SGB VI)
  largeRate: 0.55,
  // Old law: marriage before 2002 and one spouse born before 2 January 1962
  largeRateOldLaw: 0.6,
  smallRate: 0.25,
  // The small pension is paid for at most 24 months
  smallPensionMonths: 24,
  // Own income above 26.4 pension values is offset by 40 % (§ 97 SGB VI)
  allowanceInPensionValues: 26.4,
  // The allowance rises by 5.6 pension values per child entitled to an orphan's pension
  childAllowanceInPensionValues: 5.6,
  offsetRate: 0.4,
} as const
