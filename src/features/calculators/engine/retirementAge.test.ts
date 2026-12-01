import { describe, expect, it } from 'vitest'
import { getRetirementAge } from '@/features/calculators/engine/retirementAge'

// § 235 SGB VI: one month per birth year from 1947 to 1958, two months from 1959 to 1963
describe('regular retirement age', () => {
  it.each([
    [1940, 65, 0],
    [1946, 65, 0],
    [1947, 65, 1],
    [1952, 65, 6],
    [1957, 65, 11],
    [1958, 66, 0],
    [1959, 66, 2],
    [1960, 66, 4],
    [1961, 66, 6],
    [1962, 66, 8],
    [1963, 66, 10],
    [1964, 67, 0],
    [1990, 67, 0],
  ])('is %i → %i years and %i months', (birthYear, years, months) => {
    expect(getRetirementAge(birthYear)).toEqual({ years, months })
  })

  it('never falls and ends at 67 years', () => {
    const ages = Array.from({ length: 70 }, (_, index) => getRetirementAge(1940 + index))
    const totalMonths = ages.map(({ years, months }) => years * 12 + months)
    expect(totalMonths).toEqual([...totalMonths].sort((first, second) => first - second))
    expect(totalMonths.at(-1)).toBe(67 * 12)
  })
})
