import { assetAllowance } from '@/features/calculators/parameters/basicIncomeSupport'

export type ProtectedAssetsInput = {
  age: number
  // Age of the partner; undefined without a partner
  partnerAge?: number
  // Children in the household, each with the lowest allowance
  childrenCount: number
  assets: number
}

export type ProtectedAssetsResult = {
  applicantAllowance: number
  partnerAllowance: number
  childrenAllowance: number
  totalAllowance: number
  // Assets above the allowance have to be used before benefits are paid
  excessAssets: number
}

// Allowance of one person by age (§ 12 Abs. 2 SGB II)
export const getAssetAllowance = (age: number): number =>
  assetAllowance.steps.find((step) => age >= step.fromAge)?.amount ?? assetAllowance.base

export function calculateProtectedAssets(
  input: ProtectedAssetsInput,
): ProtectedAssetsResult {
  const applicantAllowance = getAssetAllowance(input.age)
  const partnerAllowance =
    input.partnerAge === undefined ? 0 : getAssetAllowance(input.partnerAge)
  const childrenAllowance = input.childrenCount * assetAllowance.base
  const totalAllowance = applicantAllowance + partnerAllowance + childrenAllowance

  return {
    applicantAllowance,
    partnerAllowance,
    childrenAllowance,
    totalAllowance,
    excessAssets: Math.max(0, input.assets - totalAllowance),
  }
}
