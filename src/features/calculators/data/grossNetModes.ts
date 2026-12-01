// URL values of the gross-net page's calculation modes (?modus=…); copy lives in i18n.
export const GROSS_NET_MODES = [
  'brutto-netto',
  'netto-brutto',
  'arbeitgeberkosten',
  'teilzeit',
  'firmenwagen',
] as const

export type GrossNetMode = (typeof GROSS_NET_MODES)[number]

export const DEFAULT_GROSS_NET_MODE: GrossNetMode = 'brutto-netto'

export const GROSS_NET_MODE_PARAM = 'modus'

// The default mode keeps the plain page URL
export const toGrossNetModeSearch = (mode: GrossNetMode): string =>
  mode === DEFAULT_GROSS_NET_MODE ? '' : `?${GROSS_NET_MODE_PARAM}=${mode}`

// Unknown or missing URL values fall back to the default mode
export const parseGrossNetMode = (value: string | null): GrossNetMode =>
  GROSS_NET_MODES.find((mode) => mode === value) ?? DEFAULT_GROSS_NET_MODE
