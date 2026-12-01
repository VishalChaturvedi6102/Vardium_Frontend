import { describe, expect, it } from 'vitest'
import {
  findBmfMismatches,
  type BmfCase,
} from '@/features/calculators/engine/bmfReference'
import extendedCases from '@/features/calculators/engine/fixtures/bmfWageTax2026Extended.json'

// Golden data from the BMF interface for the tax-card Freibetrag, private health insurance
// (with/without employer subsidy) and pension / unemployment exemption (see
// scripts/generateBmfExtendedFixtures.mjs).
describe('wage tax options vs. official BMF interface (extended cases)', () => {
  const cases = extendedCases as BmfCase[]

  it('has the full set of reference cases', () => {
    expect(cases).toHaveLength(794)
  })

  it('matches the monthly wage tax (LSTLZZ) in every case', () => {
    expect(findBmfMismatches(cases, 'lstlzz')).toEqual([])
  })

  it('matches the monthly solidarity surcharge (SOLZLZZ) in every case', () => {
    expect(findBmfMismatches(cases, 'solzlzz')).toEqual([])
  })

  it('matches the church tax base (BK) in every case', () => {
    expect(findBmfMismatches(cases, 'bk')).toEqual([])
  })
})
