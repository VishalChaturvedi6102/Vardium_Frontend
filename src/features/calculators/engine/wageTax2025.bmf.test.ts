import { describe, expect, it } from 'vitest'
import {
  findBmfMismatches,
  type BmfCase,
} from '@/features/calculators/engine/bmfReference'
import baseCases from '@/features/calculators/engine/fixtures/bmfWageTax2025.json'
import extendedCases from '@/features/calculators/engine/fixtures/bmfWageTax2025Extended.json'

// Golden data for tax year 2025 from the BMF's official interface (see
// scripts/generateBmfFixtures.mjs and generateBmfExtendedFixtures.mjs, run with the year 2025).
const sets = [
  { name: 'base set', cases: baseCases as BmfCase[], size: 608 },
  {
    name: 'Freibetrag, private insurance, exemptions and class V/VI limits',
    cases: extendedCases as BmfCase[],
    size: 794,
  },
]

describe.each(sets)(
  'wage tax 2025 vs. official BMF interface: $name',
  ({ cases, size }) => {
    it('has the full set of reference cases', () => {
      expect(cases).toHaveLength(size)
    })

    it('matches the monthly wage tax (LSTLZZ) in every case', () => {
      expect(findBmfMismatches(cases, 'lstlzz', 2025)).toEqual([])
    })

    it('matches the monthly solidarity surcharge (SOLZLZZ) in every case', () => {
      expect(findBmfMismatches(cases, 'solzlzz', 2025)).toEqual([])
    })

    it('matches the church tax base (BK) in every case', () => {
      expect(findBmfMismatches(cases, 'bk', 2025)).toEqual([])
    })
  },
)
