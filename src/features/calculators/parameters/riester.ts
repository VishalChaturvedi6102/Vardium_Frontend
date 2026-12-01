// Riester subsidy (§§ 84, 85, 86 EStG) as it applies until the reform of 2027, which only changes
// new contracts; existing contracts keep these rules. Verify against the BMF when the reform starts.
export const riester = {
  basicAllowance: 175,
  childAllowanceBorn2007OrEarlier: 185,
  childAllowanceBorn2008OrLater: 300,
  // Minimum own contribution: 4 % of last year's income minus the allowances
  minimumContributionRate: 0.04,
  // Lowest own contribution that still earns the full allowance
  minimumContributionAmount: 60,
  // Ceiling for contributions plus allowances, also the cap of the special expenses deduction
  maximumTotalContribution: 2100,
} as const
