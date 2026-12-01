import { describe, expect, it } from 'vitest'
import {
  findBmfMismatches,
  type BmfCase,
} from '@/features/calculators/engine/bmfReference'
import bmfCases from '@/features/calculators/engine/fixtures/bmfWageTax2026.json'

// Golden data: 608 cases answered by the BMF's official external interface (see
// scripts/generateBmfFixtures.mjs).
describe('wage tax vs. official BMF interface (608 cases)', () => {
  const cases = bmfCases as BmfCase[]

  it('has the full set of reference cases', () => {
    expect(cases).toHaveLength(608)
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
