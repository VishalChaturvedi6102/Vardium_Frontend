// Trade tax (GewStG §§ 8, 11, 16) and its credit against income tax (§ 35 EStG) for individual
// entrepreneurs and partnerships. Corporations (no allowance, no credit) are not modelled.
export const tradeTax = {
  // Allowance on the trade income of natural persons and partnerships (§ 11 Abs. 1)
  allowance: 24_500,
  measureRate: 0.035,
  // The trade income is rounded down to full 100 euros (§ 11 Abs. 1)
  roundingStep: 100,
  // Add-backs (§ 8 Nr. 1): a quarter of the weighted sum above 200,000 euros
  addBackAllowance: 200_000,
  addBackShare: 0.25,
  weights: {
    debtInterest: 1,
    movableRents: 0.2,
    immovableRents: 0.5,
    licenseFees: 0.25,
  },
  // Credit against income tax: four times the measure amount (§ 35 EStG)
  incomeTaxCreditFactor: 4,
  // Municipal rates may not be lower than this in 2026; 280 % from 2027
  minimumAssessmentRate: 200,
} as const
