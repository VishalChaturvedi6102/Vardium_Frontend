import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { FinanceCalculatorsSection } from '@/features/home/components/FinanceCalculatorsSection'
import {
  CALCULATORS_PER_PAGE,
  financeCalculatorGroupIds,
  financeCalculators,
} from '@/features/home/data/financeCalculators'
import { I18nProvider } from '@/i18n/I18nProvider'
import { de } from '@/i18n/locales/de'

describe('calculator groups on the home page', () => {
  const groupKeys = Object.keys(de.calculators.groups)

  it('lists every group of the copy exactly once', () => {
    expect([...financeCalculatorGroupIds].sort()).toEqual([...groupKeys].sort())
  })

  it('puts every calculator into a listed group', () => {
    for (const { id, groupId } of financeCalculators) {
      expect(financeCalculatorGroupIds, id).toContain(groupId)
    }
  })

  it('has no empty group and no calculator twice', () => {
    for (const groupId of financeCalculatorGroupIds) {
      expect(
        financeCalculators.some((calculator) => calculator.groupId === groupId),
      ).toBe(true)
    }
    const ids = financeCalculators.map(({ id }) => id)
    expect(new Set(ids).size).toBe(ids.length)
  })
})

describe('calculator section markup', () => {
  const html = renderToString(
    <I18nProvider>
      <MemoryRouter>
        <FinanceCalculatorsSection />
      </MemoryRouter>
    </I18nProvider>,
  )
  const headingLevels = [...html.matchAll(/<h([1-6])[\s>]/g)].map((match) =>
    Number(match[1]),
  )

  it('shows the section title and one heading per calculator of the first page', () => {
    expect(headingLevels.filter((level) => level === 2)).toHaveLength(1)
    expect(headingLevels.filter((level) => level === 3)).toHaveLength(
      CALCULATORS_PER_PAGE,
    )
  })

  it('offers page navigation because the calculators exceed one page', () => {
    expect(financeCalculators.length).toBeGreaterThan(CALCULATORS_PER_PAGE)
    expect(html).toContain(`aria-label="${de.calculators.pagination.next}"`)
  })

  it('never skips a heading level', () => {
    headingLevels.forEach((level, index) => {
      const previous = headingLevels[index - 1] ?? level - 1
      expect(level - previous, `heading ${index}`).toBeLessThanOrEqual(1)
    })
  })
})
