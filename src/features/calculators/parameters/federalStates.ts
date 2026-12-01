// Order = display order of the state select (see calculatorPages.options.federalState).
export const FEDERAL_STATE_IDS = [
  'badenWuerttemberg',
  'bayern',
  'berlin',
  'brandenburg',
  'bremen',
  'hamburg',
  'hessen',
  'mecklenburgVorpommern',
  'niedersachsen',
  'nordrheinWestfalen',
  'rheinlandPfalz',
  'saarland',
  'sachsen',
  'sachsenAnhalt',
  'schleswigHolstein',
  'thueringen',
] as const

export type FederalStateId = (typeof FEDERAL_STATE_IDS)[number]

const REDUCED_CHURCH_TAX_STATES: readonly FederalStateId[] = [
  'badenWuerttemberg',
  'bayern',
]

// Church tax: 8 % of the wage tax in Baden-Württemberg and Bavaria, 9 % elsewhere
export const getChurchTaxRatePercent = (federalState: FederalStateId): number =>
  REDUCED_CHURCH_TAX_STATES.includes(federalState) ? 8 : 9

// Saxony has its own care insurance split (employees pay more)
export const isSaxonyState = (federalState: FederalStateId): boolean =>
  federalState === 'sachsen'
