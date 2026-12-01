import { roundToCents } from '@/features/calculators/engine/socialSecurity'
import { companyCarBenefit } from '@/features/calculators/parameters/taxYear2026'

export type CompanyCarType = 'combustion' | 'hybrid' | 'electric'

export type CompanyCarInput = {
  // Gross list price including VAT when new
  listPrice: number
  carType: CompanyCarType
  oneWayCommuteKm: number
  // Own monthly payment towards the car, reduces the benefit
  monthlyOwnContribution: number
}

export type CompanyCarResult = {
  privateUseBenefit: number
  commuteBenefit: number
  monthlyBenefit: number
  annualBenefit: number
}

type CompanyCarRates = { privateUseRate: number; commuteRatePerKm: number }

// Electric cars only get the lowest rates up to the list price limit.
function selectRates(carType: CompanyCarType, listPrice: number): CompanyCarRates {
  if (carType === 'electric') {
    return listPrice <= companyCarBenefit.electricListPriceLimit
      ? companyCarBenefit.electric
      : companyCarBenefit.hybrid
  }
  return companyCarBenefit[carType]
}

// The list price counts rounded down to full 100 €.
const roundDownListPrice = (listPrice: number): number =>
  Math.floor(listPrice / companyCarBenefit.listPriceRoundingStep) *
  companyCarBenefit.listPriceRoundingStep

export function calculateCompanyCarBenefit(input: CompanyCarInput): CompanyCarResult {
  const listPrice = roundDownListPrice(input.listPrice)
  const rates = selectRates(input.carType, listPrice)

  const privateUseBenefit = roundToCents(listPrice * rates.privateUseRate)
  const commuteBenefit = roundToCents(
    listPrice * rates.commuteRatePerKm * input.oneWayCommuteKm,
  )
  const monthlyBenefit = Math.max(
    0,
    privateUseBenefit + commuteBenefit - input.monthlyOwnContribution,
  )

  return {
    privateUseBenefit,
    commuteBenefit,
    monthlyBenefit,
    annualBenefit: monthlyBenefit * 12,
  }
}
