import { describe, expect, it } from 'vitest'
import { isFieldVisible } from '@/features/calculators/lib/fieldVisibility'

describe('isFieldVisible', () => {
  const premiumField = {
    visibleWhen: { field: 'healthInsuranceType', equals: 'private' },
  }

  it('always shows a field without a condition', () => {
    expect(isFieldVisible({}, {})).toBe(true)
  })

  it('shows a field while the controlling field has the expected value', () => {
    expect(isFieldVisible(premiumField, { healthInsuranceType: 'private' })).toBe(true)
  })

  it('hides a field for any other value or while the value is unset', () => {
    expect(isFieldVisible(premiumField, { healthInsuranceType: 'statutory' })).toBe(false)
    expect(isFieldVisible(premiumField, {})).toBe(false)
  })

  it('compares booleans and numbers strictly', () => {
    const subsidyField = { visibleWhen: { field: 'hasChildren', equals: true } }
    expect(isFieldVisible(subsidyField, { hasChildren: true })).toBe(true)
    expect(isFieldVisible(subsidyField, { hasChildren: 'true' })).toBe(false)
  })
})
