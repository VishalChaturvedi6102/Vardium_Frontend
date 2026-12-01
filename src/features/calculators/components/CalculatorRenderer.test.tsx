import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { CalculatorRenderer } from '@/features/calculators/components/CalculatorRenderer'
import { financeCalculators } from '@/features/home/data/financeCalculators'
import { de } from '@/i18n/locales/de'

const NOT_FOUND_MARKER = 'calculator-not-found'
const renderCalculator = (calculatorId: string): string =>
  renderToString(
    <CalculatorRenderer
      calculatorId={calculatorId}
      notFound={<p>{NOT_FOUND_MARKER}</p>}
    />,
  )

describe('calculator registration', () => {
  const catalogueIds = Object.keys(de.calculators.items)

  it('shows every calculator of the catalogue on the home page', () => {
    expect(financeCalculators.map(({ id }) => id).sort()).toEqual(
      [...catalogueIds].sort(),
    )
  })

  it.each(catalogueIds)('has a page for %s', (calculatorId) => {
    expect(renderCalculator(calculatorId)).not.toContain(NOT_FOUND_MARKER)
  })

  it('shows the not-found content for an unknown calculator', () => {
    expect(renderCalculator('does-not-exist')).toContain(NOT_FOUND_MARKER)
  })
})
