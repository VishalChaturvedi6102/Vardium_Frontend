import { describe, expect, it } from 'vitest'
import {
  DEFAULT_GROSS_NET_MODE,
  GROSS_NET_MODES,
  parseGrossNetMode,
  toGrossNetModeSearch,
} from '@/features/calculators/data/grossNetModes'

describe('gross-net modes in the URL', () => {
  it('reads every known mode', () => {
    for (const mode of GROSS_NET_MODES) expect(parseGrossNetMode(mode)).toBe(mode)
  })

  it('falls back to the default mode for missing or unknown values', () => {
    expect(parseGrossNetMode(null)).toBe(DEFAULT_GROSS_NET_MODE)
    expect(parseGrossNetMode('')).toBe(DEFAULT_GROSS_NET_MODE)
    expect(parseGrossNetMode('unknown')).toBe(DEFAULT_GROSS_NET_MODE)
  })

  it('keeps the plain URL for the default mode and writes the others as ?modus=', () => {
    expect(toGrossNetModeSearch(DEFAULT_GROSS_NET_MODE)).toBe('')
    expect(toGrossNetModeSearch('teilzeit')).toBe('?modus=teilzeit')
  })

  it('round-trips every mode through the search string', () => {
    for (const mode of GROSS_NET_MODES) {
      const value = new URLSearchParams(toGrossNetModeSearch(mode)).get('modus')
      expect(parseGrossNetMode(value)).toBe(mode)
    }
  })
})
