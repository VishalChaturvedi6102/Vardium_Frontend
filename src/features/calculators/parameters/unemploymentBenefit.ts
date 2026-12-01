// Unemployment benefit (§§ 147–153 SGB III) and short-time work allowance (§§ 105, 106 SGB III).
// Sources: gesetze-im-internet.de; verify the flat rate and the pension ceiling each January.
export const benefitRates = {
  // Standard rate; the increased rate applies with a child (§ 149 / § 105 SGB III)
  standard: 0.6,
  increased: 0.67,
} as const

export const benefitNetPay = {
  // Sozialversicherungspauschale of the Leistungsentgelt (§ 153 Abs. 1 Satz 2 Nr. 1 SGB III)
  socialSecurityFlatRate: 0.2,
  // The monthly amount of a daily benefit is counted with 30 days
  daysPerMonth: 30,
} as const

export const unemploymentBenefit = {
  // Daily assessment pay: gross pay of the assessment period per calendar day
  daysPerYear: 365,
  // Duration (§ 147 SGB III) by months in compulsory insurance, any age
  durationSteps: [
    { insuredMonths: 24, months: 12 },
    { insuredMonths: 20, months: 10 },
    { insuredMonths: 16, months: 8 },
    { insuredMonths: 12, months: 6 },
  ],
  // Longer duration from age 50, 55 and 58
  olderDurationSteps: [
    { minAge: 58, insuredMonths: 48, months: 24 },
    { minAge: 55, insuredMonths: 36, months: 18 },
    { minAge: 50, insuredMonths: 30, months: 15 },
  ],
} as const

export const shortTimeWorkAllowance = {
  // Soll and Ist pay are rounded up to the next multiple of this amount (§ 106 SGB III)
  roundingStep: 20,
} as const
