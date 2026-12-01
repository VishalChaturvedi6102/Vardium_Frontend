import { roundToCents } from '@/features/calculators/engine/socialSecurity'
import type { TaxClass } from '@/features/calculators/engine/taxClass'
import {
  calculateAnnualWageTax,
  toMonthlyShare,
} from '@/features/calculators/engine/wageTax'
import { benefitNetPay } from '@/features/calculators/parameters/unemploymentBenefit'
import { defaultTaxYearParameters } from '@/features/calculators/parameters/taxYearParameters'

const MONTHS_PER_YEAR = 12

// Pauschaliertes Nettoentgelt (Leistungsentgelt, § 153 SGB III): gross up to the pension ceiling
// minus the 20 % social security flat rate, wage tax (with the provision allowance) and solidarity
// surcharge. No church tax, no child allowances, no individual allowances.
export function calculateBenefitNetPay(monthlyGross: number, taxClass: TaxClass): number {
  const { socialSecurity } = defaultTaxYearParameters
  const ceiling = socialSecurity.pensionUnemploymentCeilingYear / MONTHS_PER_YEAR
  const gross = Math.min(monthlyGross, ceiling)

  const annualTax = calculateAnnualWageTax({
    annualGross: roundToCents(gross * MONTHS_PER_YEAR),
    taxClass,
    childAllowanceCount: 0,
    // One child: the care insurance part of the provision allowance without childless surcharge
    childrenCount: 1,
    healthAdditionalRatePercent: socialSecurity.averageHealthAdditionalRatePercent,
  })

  return roundToCents(
    gross -
      gross * benefitNetPay.socialSecurityFlatRate -
      toMonthlyShare(annualTax.annualWageTax) -
      toMonthlyShare(annualTax.annualSolidaritySurcharge),
  )
}
