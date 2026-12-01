import { useState } from 'react'
import { Section } from '@/components/common/Section'
import { SectionHeader } from '@/components/common/SectionHeader'
import { SECTION_IDS } from '@/config/routePaths'
import { FinanceCalculatorCard } from '@/features/home/components/FinanceCalculatorCard'
import { FinanceCalculatorPagination } from '@/features/home/components/FinanceCalculatorPagination'
import {
  CALCULATORS_PER_PAGE,
  financeCalculators,
  MOBILE_CALCULATORS_PER_PAGE,
} from '@/features/home/data/financeCalculators'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { useI18n } from '@/i18n/useI18n'

export function FinanceCalculatorsSection() {
  const { calculators } = useI18n().messages
  const isMobile = useMediaQuery('(max-width: 767px)')
  const [requestedPage, setRequestedPage] = useState(1)

  const calculatorsPerPage = isMobile
    ? MOBILE_CALCULATORS_PER_PAGE
    : CALCULATORS_PER_PAGE
  const pageCount = Math.ceil(financeCalculators.length / calculatorsPerPage)
  // Page size changes on resize, so the stored page can exceed the new count
  const page = Math.min(requestedPage, pageCount)
  const firstIndex = (page - 1) * calculatorsPerPage
  const pageCalculators = financeCalculators.slice(
    firstIndex,
    firstIndex + calculatorsPerPage,
  )

  return (
    <Section
      id={SECTION_IDS.calculators}
      tone="muted"
      aria-labelledby="calculators-title"
    >
      <SectionHeader title={calculators.title} titleId="calculators-title" />
      {/* Fixed rows keep the height stable on the shorter last page */}
      <ul className="grid auto-rows-fr grid-cols-2 grid-rows-3 gap-3 md:grid-rows-4 lg:grid-cols-4 lg:grid-rows-2 lg:gap-6">
        {pageCalculators.map((financeCalculator) => (
          <li key={financeCalculator.id}>
            <FinanceCalculatorCard financeCalculator={financeCalculator} />
          </li>
        ))}
      </ul>
      <FinanceCalculatorPagination
        page={page}
        pageCount={pageCount}
        onPageChange={setRequestedPage}
      />
    </Section>
  )
}
