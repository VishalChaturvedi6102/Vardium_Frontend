import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useI18n } from '@/i18n/useI18n'

type FinanceCalculatorPaginationProps = {
  page: number
  pageCount: number
  onPageChange: (page: number) => void
}

export function FinanceCalculatorPagination({
  page,
  pageCount,
  onPageChange,
}: FinanceCalculatorPaginationProps) {
  const { pagination } = useI18n().messages.calculators
  if (pageCount <= 1) return null

  return (
    <nav
      aria-label={pagination.label}
      className="mt-6 flex items-center justify-center gap-4 lg:mt-8"
    >
      <Button
        variant="cta"
        className="size-11"
        aria-label={pagination.previous}
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
      >
        <ChevronLeft aria-hidden className="size-5" />
      </Button>
      <p aria-live="polite" className="text-body-sm font-semibold text-navy">
        {pagination.page} {page} {pagination.of} {pageCount}
      </p>
      <Button
        variant="cta"
        className="size-11"
        aria-label={pagination.next}
        disabled={page === pageCount}
        onClick={() => onPageChange(page + 1)}
      >
        <ChevronRight aria-hidden className="size-5" />
      </Button>
    </nav>
  )
}
