import { AcquisitionTaxCalculator } from '@/features/calculators/components/AcquisitionTaxCalculator'

export function InheritanceTaxCalculator() {
  return <AcquisitionTaxCalculator calculatorId="erbschaftsteuer" type="inheritance" />
}
