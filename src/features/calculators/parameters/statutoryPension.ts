// Statutory pension values (gesetzliche Rentenversicherung). Sources: Rentenwertbestimmungsverordnung
// 2026 (Bundesrat 12.06.2026), Sozialversicherungs-Rechengrößenverordnung 2026, § 235 SGB VI.
// Verify again every July (pension value) and every January (average wage).
export const statutoryPension = {
  // Year the values below are valid for
  valuesYear: 2026,
  // Aktueller Rentenwert since 1 July 2026: monthly pension per pension point, in euros
  pensionValue: 42.52,
  // Vorläufiges Durchschnittsentgelt 2026: annual income worth exactly one pension point
  averageWage: 51_944,
  // Pension points are rounded to four decimals per year
  pointsDecimals: 4,
} as const

// Regelaltersgrenze: 65 years for birth year 1946 and earlier, then +1 month per birth year up to
// 1958, +2 months per birth year up to 1963, 67 years from 1964 (§ 235 SGB VI).
export const retirementAge = {
  baseMonths: 65 * 12,
  lastOneMonthStepBirthYear: 1958,
  lastTwoMonthStepBirthYear: 1963,
  firstStepBirthYear: 1947,
  finalMonths: 67 * 12,
} as const
