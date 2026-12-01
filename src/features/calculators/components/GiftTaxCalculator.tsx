import { AcquisitionTaxCalculator } from '@/features/calculators/components/AcquisitionTaxCalculator'

export function GiftTaxCalculator() {
  return <AcquisitionTaxCalculator calculatorId="schenkungsteuer" type="gift" />
}
