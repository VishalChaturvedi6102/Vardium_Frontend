import { Suspense } from 'react'
import type { GrossNetMode } from '@/features/calculators/data/grossNetModes'
import { useGrossNetMode } from '@/features/calculators/hooks/useGrossNetMode'
import { lazyNamed } from '@/lib/lazyNamed'

const modeComponents = {
  'brutto-netto': lazyNamed(
    () => import('@/features/calculators/components/GrossToNetMode'),
    'GrossToNetMode',
  ),
  'netto-brutto': lazyNamed(
    () => import('@/features/calculators/components/NetToGrossMode'),
    'NetToGrossMode',
  ),
  arbeitgeberkosten: lazyNamed(
    () => import('@/features/calculators/components/EmployerCostMode'),
    'EmployerCostMode',
  ),
  teilzeit: lazyNamed(
    () => import('@/features/calculators/components/PartTimeMode'),
    'PartTimeMode',
  ),
  firmenwagen: lazyNamed(
    () => import('@/features/calculators/components/CompanyCarMode'),
    'CompanyCarMode',
  ),
} satisfies Record<GrossNetMode, unknown>

// Gross-net page: the calculation mode comes from the URL (?modus=…); each mode has its own form.
export function GrossToNetCalculator() {
  const mode = useGrossNetMode()
  const ModeComponent = modeComponents[mode]

  return (
    <Suspense fallback={<div className="min-h-[40rem]" aria-hidden />}>
      <ModeComponent key={mode} />
    </Suspense>
  )
}
