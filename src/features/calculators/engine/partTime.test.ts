import { describe, expect, it } from 'vitest'
import { calculateGrossToNet } from '@/features/calculators/engine/grossToNet'
import {
  calculatePartTime,
  type PartTimeInput,
} from '@/features/calculators/engine/partTime'

const baseInput: PartTimeInput = {
  monthlyGross: 4000,
  taxClass: 1,
  childAllowanceCount: 0,
  childrenCount: 0,
  churchTaxRatePercent: 0,
  healthAdditionalRatePercent: 2.9,
  isSaxony: false,
  currentWeeklyHours: 40,
  newWeeklyHours: 20,
}

describe('part time', () => {
  it('scales the gross pro rata with the weekly hours', () => {
    const result = calculatePartTime(baseInput)
    expect(result.current.monthlyGross).toBe(4000)
    expect(result.changed.monthlyGross).toBe(2000)
    expect(result.grossDifference).toBe(-2000)
  })

  it('calculates both sides like a plain gross-to-net calculation', () => {
    const { currentWeeklyHours, newWeeklyHours, ...grossToNetInput } = baseInput
    expect([currentWeeklyHours, newWeeklyHours]).toEqual([40, 20])

    const result = calculatePartTime(baseInput)
    expect(result.current).toEqual(calculateGrossToNet(grossToNetInput))
    expect(result.changed).toEqual(
      calculateGrossToNet({ ...grossToNetInput, monthlyGross: 2000 }),
    )
  })

  it('loses less net than gross because the tax falls progressively', () => {
    const { grossDifference, netDifference } = calculatePartTime(baseInput)
    expect(netDifference).toBeLessThan(0)
    expect(Math.abs(netDifference)).toBeLessThan(Math.abs(grossDifference))
  })

  it('changes nothing for unchanged hours', () => {
    const result = calculatePartTime({ ...baseInput, newWeeklyHours: 40 })
    expect(result.grossDifference).toBe(0)
    expect(result.netDifference).toBe(0)
  })

  it('raises gross and net for more hours', () => {
    const result = calculatePartTime({ ...baseInput, newWeeklyHours: 45 })
    expect(result.changed.monthlyGross).toBe(4500)
    expect(result.netDifference).toBeGreaterThan(0)
  })

  it('rounds the new gross to cents', () => {
    expect(
      calculatePartTime({ ...baseInput, currentWeeklyHours: 37, newWeeklyHours: 30 })
        .changed.monthlyGross,
    ).toBe(3243.24)
  })
})
