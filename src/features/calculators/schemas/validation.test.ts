import { describe, expect, it } from 'vitest'
import {
  parentalAllowanceSchema,
  shortTimeWorkSchema,
  survivorPensionSchema,
  unemploymentBenefitSchema,
} from '@/features/calculators/schemas/benefitSchemas'
import {
  bafoegRepaymentSchema,
  bafoegSchema,
  basicIncomeSupportSchema,
  protectedAssetsSchema,
} from '@/features/calculators/schemas/socialBenefitSchemas'
import { commuterAllowanceSchema } from '@/features/calculators/schemas/commuterAllowanceSchema'
import {
  pensionPointsSchema,
  riesterSchema,
  statutoryPensionSchema,
} from '@/features/calculators/schemas/retirementSchemas'
import {
  mortgageSchema,
  personalLoanSchema,
  savingsPlanSchema,
} from '@/features/calculators/schemas/calculatorSchemas'
import {
  basicPensionSchema,
  companyCarSchema,
  companyPensionSchema,
  grossToNetSchema,
  healthFundComparisonSchema,
  healthInsuranceSchema,
  netToGrossSchema,
  partTimeSchema,
} from '@/features/calculators/schemas/taxCalculatorSchemas'
import { localizeFieldError } from '@/lib/forms'

const employee = {
  period: 'month',
  grossAmount: 4000,
  taxYear: '2026',
  taxClass: '1',
  federalState: 'hamburg',
  hasChurchTax: false,
  age: 30,
  childrenCount: 0,
  childAllowanceCount: 0,
  healthInsuranceType: 'statutory',
  privateMonthlyPremium: 500,
  hasEmployerSubsidy: true,
  healthAdditionalRatePercent: 2.9,
  isPensionInsured: true,
  isUnemploymentInsured: true,
  annualTaxAllowance: 0,
  monthlyNonCashBenefit: 0,
}
const savings = {
  initialCapital: 5000,
  monthlySavings: 200,
  termYears: 20,
  annualReturnPercent: 6,
  annualFundCostsPercent: 0.2,
  hasTaxApplied: false,
}
const mortgage = {
  purchasePrice: 400_000,
  equity: 80_000,
  closingCostPercent: 7.5,
  nominalRatePercent: 3.6,
  initialRepaymentPercent: 2,
  fixedRatePeriodYears: 10,
}

// Messages produced by the schemas for one field (null = valid)
function messageFor(
  result: {
    success: boolean
    error?: { issues: { path: PropertyKey[]; message: string }[] }
  },
  field: string,
): string | null {
  if (result.success) return null
  return result.error?.issues.find((issue) => issue.path[0] === field)?.message ?? null
}

describe('form validation', () => {
  it('rejects empty and non-numeric values as invalid', () => {
    expect(
      messageFor(
        grossToNetSchema.safeParse({ ...employee, grossAmount: Number.NaN }),
        'grossAmount',
      ),
    ).toBe('invalid')
    expect(
      messageFor(
        personalLoanSchema.safeParse({
          loanAmount: Number.NaN,
          nominalRatePercent: 5,
          termMonths: 12,
        }),
        'loanAmount',
      ),
    ).toBe('invalid')
  })

  it('carries the allowed range in the message', () => {
    expect(
      messageFor(
        grossToNetSchema.safeParse({ ...employee, grossAmount: 1999 }),
        'grossAmount',
      ),
    ).toBe('range|2000|50000')
    expect(
      messageFor(
        personalLoanSchema.safeParse({
          loanAmount: 5000,
          nominalRatePercent: 26,
          termMonths: 12,
        }),
        'nominalRatePercent',
      ),
    ).toBe('range|0|25')
  })

  it('accepts both limits of every range', () => {
    expect(grossToNetSchema.safeParse({ ...employee, grossAmount: 2000 }).success).toBe(
      true,
    )
    expect(grossToNetSchema.safeParse({ ...employee, grossAmount: 50_000 }).success).toBe(
      true,
    )
    expect(
      personalLoanSchema.safeParse({
        loanAmount: 100,
        nominalRatePercent: 0,
        termMonths: 1,
      }).success,
    ).toBe(true)
    expect(
      personalLoanSchema.safeParse({
        loanAmount: 1_000_000,
        nominalRatePercent: 25,
        termMonths: 120,
      }).success,
    ).toBe(true)
  })

  it('requires whole numbers for years, months and children', () => {
    expect(
      messageFor(
        grossToNetSchema.safeParse({ ...employee, childrenCount: 2.5 }),
        'childrenCount',
      ),
    ).toBe('wholeNumber')
    expect(
      messageFor(
        savingsPlanSchema.safeParse({ ...savings, termYears: 2.7 }),
        'termYears',
      ),
    ).toBe('wholeNumber')
    expect(
      messageFor(
        personalLoanSchema.safeParse({
          loanAmount: 5000,
          nominalRatePercent: 5,
          termMonths: 12.5,
        }),
        'termMonths',
      ),
    ).toBe('wholeNumber')
    expect(
      messageFor(
        mortgageSchema.safeParse({ ...mortgage, fixedRatePeriodYears: 7.3 }),
        'fixedRatePeriodYears',
      ),
    ).toBe('wholeNumber')
    expect(
      messageFor(
        healthInsuranceSchema.safeParse({
          monthlyIncome: 7000,
          employmentStatus: 'employee',
          healthAdditionalRatePercent: 2.9,
          childrenCount: 1.5,
          privateMonthlyPremium: 600,
        }),
        'childrenCount',
      ),
    ).toBe('wholeNumber')
  })

  it('requires child allowances in steps of 0.5', () => {
    expect(
      messageFor(
        grossToNetSchema.safeParse({ ...employee, childAllowanceCount: 0.3 }),
        'childAllowanceCount',
      ),
    ).toBe('halfStep')
    for (const valid of [0, 0.5, 1, 2.5]) {
      expect(
        grossToNetSchema.safeParse({ ...employee, childAllowanceCount: valid }).success,
      ).toBe(true)
    }
  })

  it('rejects negative numbers everywhere', () => {
    expect(savingsPlanSchema.safeParse({ ...savings, monthlySavings: -1 }).success).toBe(
      false,
    )
    expect(mortgageSchema.safeParse({ ...mortgage, equity: -1 }).success).toBe(false)
    expect(
      basicPensionSchema.safeParse({
        taxableIncome: -5,
        assessment: 'single',
        annualContribution: 1000,
        existingPensionContributions: 0,
        churchTax: 'none',
      }).success,
    ).toBe(false)
    expect(
      healthFundComparisonSchema.safeParse({
        monthlyIncome: 4000,
        employmentStatus: 'employee',
        currentRatePercent: -1,
        newRatePercent: 2,
      }).success,
    ).toBe(false)
  })

  it('requires money for a savings plan', () => {
    expect(
      messageFor(
        savingsPlanSchema.safeParse({ ...savings, initialCapital: 0, monthlySavings: 0 }),
        'monthlySavings',
      ),
    ).toBe('savingsRequired')
    expect(
      savingsPlanSchema.safeParse({ ...savings, initialCapital: 0, monthlySavings: 50 })
        .success,
    ).toBe(true)
    expect(
      savingsPlanSchema.safeParse({ ...savings, initialCapital: 1000, monthlySavings: 0 })
        .success,
    ).toBe(true)
  })

  it('rejects equity that covers the whole price including costs', () => {
    expect(
      messageFor(mortgageSchema.safeParse({ ...mortgage, equity: 430_000 }), 'equity'),
    ).toBe('equityTooHigh')
    expect(mortgageSchema.safeParse({ ...mortgage, equity: 429_999 }).success).toBe(true)
  })

  it('limits the salary conversion to half of the gross salary', () => {
    const pension = { ...employee, monthlyConversion: 0, employerSubsidyPercent: 15 }
    expect(
      companyPensionSchema.safeParse({ ...pension, monthlyConversion: 2000 }).success,
    ).toBe(true)
    expect(
      messageFor(
        companyPensionSchema.safeParse({ ...pension, monthlyConversion: 2001 }),
        'monthlyConversion',
      ),
    ).toBe('range|0|2000')
    expect(
      messageFor(
        companyPensionSchema.safeParse({
          ...pension,
          grossAmount: 2500,
          monthlyConversion: 1300,
        }),
        'monthlyConversion',
      ),
    ).toBe('conversionTooHigh')
  })

  it('rejects unknown select values', () => {
    expect(grossToNetSchema.safeParse({ ...employee, taxClass: '7' }).success).toBe(false)
    expect(
      grossToNetSchema.safeParse({ ...employee, federalState: 'atlantis' }).success,
    ).toBe(false)
    expect(
      grossToNetSchema.safeParse({ ...employee, healthInsuranceType: 'other' }).success,
    ).toBe(false)
    expect(
      basicPensionSchema.safeParse({
        taxableIncome: 60_000,
        assessment: 'married',
        annualContribution: 1000,
        existingPensionContributions: 0,
        churchTax: 'none',
      }).success,
    ).toBe(false)
  })
})

describe('employee form: period, insurance type and age', () => {
  const grossMessage = (override: Record<string, unknown>) =>
    messageFor(grossToNetSchema.safeParse({ ...employee, ...override }), 'grossAmount')
  const premiumMessage = (override: Record<string, unknown>) =>
    messageFor(
      grossToNetSchema.safeParse({ ...employee, ...override }),
      'privateMonthlyPremium',
    )

  it('checks the gross amount against the range of the chosen period', () => {
    expect(grossMessage({ period: 'year', grossAmount: 23_999 })).toBe(
      'range|24000|600000',
    )
    expect(grossMessage({ period: 'year', grossAmount: 24_000 })).toBeNull()
    expect(grossMessage({ period: 'year', grossAmount: 600_000 })).toBeNull()
    expect(grossMessage({ period: 'month', grossAmount: 24_000 })).toBeNull()
    expect(grossMessage({ period: 'month', grossAmount: 50_001 })).toBe(
      'range|2000|50000',
    )
  })

  it('validates the private premium only for private insurance', () => {
    const invalidPremium = { privateMonthlyPremium: Number.NaN }
    expect(
      premiumMessage({ healthInsuranceType: 'statutory', ...invalidPremium }),
    ).toBeNull()
    expect(
      premiumMessage({ healthInsuranceType: 'voluntary', ...invalidPremium }),
    ).toBeNull()
    expect(premiumMessage({ healthInsuranceType: 'private', ...invalidPremium })).toBe(
      'invalid',
    )
    expect(
      premiumMessage({ healthInsuranceType: 'private', privateMonthlyPremium: 3001 }),
    ).toBe('range|0|3000')
    expect(
      premiumMessage({ healthInsuranceType: 'private', privateMonthlyPremium: 0 }),
    ).toBeNull()
  })

  it('limits the age to working-age values in whole years', () => {
    const ageMessage = (age: number) =>
      messageFor(grossToNetSchema.safeParse({ ...employee, age }), 'age')
    expect(ageMessage(15)).toBe('range|16|100')
    expect(ageMessage(16)).toBeNull()
    expect(ageMessage(100)).toBeNull()
    expect(ageMessage(101)).toBe('range|16|100')
    expect(ageMessage(30.5)).toBe('wholeNumber')
  })

  it('rejects negative allowances and benefits', () => {
    expect(
      grossToNetSchema.safeParse({ ...employee, annualTaxAllowance: -1 }).success,
    ).toBe(false)
    expect(
      grossToNetSchema.safeParse({ ...employee, monthlyNonCashBenefit: -1 }).success,
    ).toBe(false)
  })

  it('compares the salary conversion with the monthly equivalent of an annual gross', () => {
    const pension = { ...employee, monthlyConversion: 1300, employerSubsidyPercent: 15 }
    expect(
      messageFor(
        companyPensionSchema.safeParse({
          ...pension,
          period: 'year',
          grossAmount: 30_000,
        }),
        'monthlyConversion',
      ),
    ).toBe('conversionTooHigh')
    expect(
      companyPensionSchema.safeParse({ ...pension, period: 'year', grossAmount: 36_000 })
        .success,
    ).toBe(true)
  })
})

describe('tax year select', () => {
  it('accepts the supported years', () => {
    for (const taxYear of ['2025', '2026']) {
      expect(grossToNetSchema.safeParse({ ...employee, taxYear }).success).toBe(true)
    }
  })

  it('rejects other years', () => {
    for (const taxYear of ['2024', '2027', '', 2026]) {
      expect(grossToNetSchema.safeParse({ ...employee, taxYear }).success).toBe(false)
    }
  })
})

describe('salary mode forms', () => {
  const netEmployee = { ...employee, netAmount: 2600 }
  const partTime = { ...employee, currentWeeklyHours: 40, newWeeklyHours: 30 }
  const car = {
    listPrice: 50_000,
    carType: 'combustion',
    oneWayCommuteKm: 15,
    monthlyOwnContribution: 0,
  }
  const netMessage = (override: Record<string, unknown>) =>
    messageFor(netToGrossSchema.safeParse({ ...netEmployee, ...override }), 'netAmount')
  const hoursMessage = (override: Record<string, unknown>) =>
    messageFor(partTimeSchema.safeParse({ ...partTime, ...override }), 'newWeeklyHours')

  it('accepts the defaults of every mode', () => {
    expect(netToGrossSchema.safeParse(netEmployee).success).toBe(true)
    expect(partTimeSchema.safeParse(partTime).success).toBe(true)
    expect(companyCarSchema.safeParse(car).success).toBe(true)
  })

  it('checks the desired net against the range of the chosen period', () => {
    expect(netMessage({ netAmount: 499 })).toBe('range|500|50000')
    expect(netMessage({ netAmount: 500 })).toBeNull()
    expect(netMessage({ period: 'year', netAmount: 5999 })).toBe('range|6000|600000')
    expect(netMessage({ netAmount: Number.NaN })).toBe('invalid')
  })

  it('validates the private premium for net to gross only when private', () => {
    const premium = (override: Record<string, unknown>) =>
      messageFor(
        netToGrossSchema.safeParse({
          ...netEmployee,
          privateMonthlyPremium: Number.NaN,
          ...override,
        }),
        'privateMonthlyPremium',
      )
    expect(premium({})).toBeNull()
    expect(premium({ healthInsuranceType: 'private' })).toBe('invalid')
  })

  it('limits the weekly hours', () => {
    expect(
      messageFor(
        partTimeSchema.safeParse({ ...partTime, currentWeeklyHours: 4 }),
        'currentWeeklyHours',
      ),
    ).toBe('range|5|80')
    expect(hoursMessage({ newWeeklyHours: 81 })).toBe('range|5|80')
  })

  it('keeps the pro-rata part-time gross inside the supported range', () => {
    expect(hoursMessage({ newWeeklyHours: 20 })).toBeNull()
    expect(hoursMessage({ newWeeklyHours: 19 })).toBe(
      'partTimeGrossOutOfRange|2000|50000',
    )
    expect(hoursMessage({ grossAmount: 40_000, newWeeklyHours: 45 })).toBeNull()
    expect(hoursMessage({ grossAmount: 40_000, newWeeklyHours: 80 })).toBe(
      'partTimeGrossOutOfRange|2000|50000',
    )
  })

  it('uses the monthly equivalent of an annual gross for the part-time range', () => {
    expect(
      hoursMessage({ period: 'year', grossAmount: 48_000, newWeeklyHours: 20 }),
    ).toBeNull()
    expect(
      hoursMessage({ period: 'year', grossAmount: 48_000, newWeeklyHours: 19 }),
    ).toBe('partTimeGrossOutOfRange|2000|50000')
  })

  it('validates the company car inputs', () => {
    const carMessage = (override: Record<string, unknown>, field: string) =>
      messageFor(companyCarSchema.safeParse({ ...car, ...override }), field)
    expect(carMessage({ listPrice: 999 }, 'listPrice')).toBe('range|1000|500000')
    expect(carMessage({ oneWayCommuteKm: 501 }, 'oneWayCommuteKm')).toBe('range|0|500')
    expect(carMessage({ monthlyOwnContribution: -1 }, 'monthlyOwnContribution')).toBe(
      'range|0|5000',
    )
    expect(companyCarSchema.safeParse({ ...car, carType: 'diesel' }).success).toBe(false)
  })
})

describe('retirement and commuter forms', () => {
  const pension = {
    currentPoints: 15,
    birthYear: 1985,
    annualGross: 45_000,
    salaryGrowthPercent: 2,
    inflationPercent: 2,
    pensionAdjustmentPercent: 3,
  }
  const commuter = {
    taxYear: '2026',
    oneWayKm: 25,
    workingDays: 220,
    usesOwnCar: true,
    otherWorkExpenses: 0,
    annualGross: 45_000,
    taxClass: '1',
  }
  const messageOf = (
    schema: { safeParse: (value: unknown) => Parameters<typeof messageFor>[0] },
    value: Record<string, unknown>,
    field: string,
  ) => messageFor(schema.safeParse(value), field)

  it('accepts the defaults of every form', () => {
    expect(statutoryPensionSchema.safeParse(pension).success).toBe(true)
    expect(
      pensionPointsSchema.safeParse({ annualGross: 45_000, years: 10 }).success,
    ).toBe(true)
    expect(
      riesterSchema.safeParse({
        annualGross: 40_000,
        childrenBorn2007OrEarlier: 0,
        childrenBorn2008OrLater: 0,
      }).success,
    ).toBe(true)
    expect(commuterAllowanceSchema.safeParse(commuter).success).toBe(true)
  })

  it('limits the pension forecast inputs', () => {
    const check = (override: Record<string, unknown>, field: string) =>
      messageOf(statutoryPensionSchema, { ...pension, ...override }, field)
    expect(check({ birthYear: 1939 }, 'birthYear')).toBe('range|1940|2010')
    expect(check({ birthYear: 1985.5 }, 'birthYear')).toBe('wholeNumber')
    expect(check({ salaryGrowthPercent: -5 }, 'salaryGrowthPercent')).toBeNull()
    expect(check({ salaryGrowthPercent: -6 }, 'salaryGrowthPercent')).toBe('range|-5|10')
    expect(check({ inflationPercent: -1 }, 'inflationPercent')).toBe('range|0|10')
    expect(check({ currentPoints: 101 }, 'currentPoints')).toBe('range|0|100')
  })

  it('limits the pension points and Riester inputs', () => {
    expect(
      messageOf(pensionPointsSchema, { annualGross: 45_000, years: 0 }, 'years'),
    ).toBe('range|1|50')
    expect(
      messageOf(
        riesterSchema,
        { annualGross: -1, childrenBorn2007OrEarlier: 0, childrenBorn2008OrLater: 0 },
        'annualGross',
      ),
    ).toBe('range|0|500000')
    expect(
      messageOf(
        riesterSchema,
        {
          annualGross: 40_000,
          childrenBorn2007OrEarlier: 0,
          childrenBorn2008OrLater: 11,
        },
        'childrenBorn2008OrLater',
      ),
    ).toBe('range|0|10')
  })

  it('limits the commuter allowance inputs', () => {
    const check = (override: Record<string, unknown>, field: string) =>
      messageOf(commuterAllowanceSchema, { ...commuter, ...override }, field)
    expect(check({ oneWayKm: 0 }, 'oneWayKm')).toBe('range|1|500')
    expect(check({ oneWayKm: 12.5 }, 'oneWayKm')).toBe('wholeNumber')
    expect(check({ workingDays: 367 }, 'workingDays')).toBe('range|1|366')
    expect(check({ annualGross: 4999 }, 'annualGross')).toBe('range|5000|500000')
  })

  it('rejects unknown select values', () => {
    expect(
      commuterAllowanceSchema.safeParse({ ...commuter, taxClass: '7' }).success,
    ).toBe(false)
    expect(
      commuterAllowanceSchema.safeParse({ ...commuter, taxYear: '2024' }).success,
    ).toBe(false)
  })
})

describe('benefit forms', () => {
  const unemployment = {
    monthlyGross: 3000,
    taxClass: '1',
    hasChild: false,
    age: 35,
    insuredMonths: 24,
  }
  const shortTime = {
    targetGross: 3500,
    actualGross: 2000,
    taxClass: '1',
    hasChild: false,
  }
  const parental = {
    monthlyGross: 3000,
    taxClass: '1',
    hasChurchTax: false,
    siblingsUnder3: 0,
    siblingsUnder6: 0,
    additionalBornChildren: 0,
  }
  const survivor = {
    deceasedMonthlyPension: 1800,
    pensionType: 'large',
    isOldLaw: false,
    ownNetIncome: 1200,
    orphanChildren: 0,
  }
  const check = (
    schema: { safeParse: (value: unknown) => Parameters<typeof messageFor>[0] },
    value: Record<string, unknown>,
    field: string,
  ) => messageFor(schema.safeParse(value), field)

  it('accepts the defaults of every form', () => {
    expect(unemploymentBenefitSchema.safeParse(unemployment).success).toBe(true)
    expect(shortTimeWorkSchema.safeParse(shortTime).success).toBe(true)
    expect(parentalAllowanceSchema.safeParse(parental).success).toBe(true)
    expect(survivorPensionSchema.safeParse(survivor).success).toBe(true)
  })

  it('limits the unemployment benefit inputs', () => {
    const field = (override: Record<string, unknown>, name: string) =>
      check(unemploymentBenefitSchema, { ...unemployment, ...override }, name)
    expect(field({ monthlyGross: 99 }, 'monthlyGross')).toBe('range|100|50000')
    expect(field({ age: 15 }, 'age')).toBe('range|16|67')
    expect(field({ insuredMonths: 61 }, 'insuredMonths')).toBe('range|0|60')
    expect(field({ insuredMonths: 12.5 }, 'insuredMonths')).toBe('wholeNumber')
  })

  it('does not allow short-time work pay above the target pay', () => {
    const field = (override: Record<string, unknown>) =>
      check(shortTimeWorkSchema, { ...shortTime, ...override }, 'actualGross')
    expect(field({ actualGross: 3501 })).toBe('actualGrossTooHigh')
    expect(field({ actualGross: 3500 })).toBeNull()
    expect(field({ actualGross: 0 })).toBeNull()
    // An empty field only reports that the number is invalid
    expect(field({ actualGross: Number.NaN })).toBe('invalid')
  })

  it('limits the parental allowance inputs', () => {
    const field = (override: Record<string, unknown>, name: string) =>
      check(parentalAllowanceSchema, { ...parental, ...override }, name)
    expect(field({ monthlyGross: -1 }, 'monthlyGross')).toBe('range|0|50000')
    expect(field({ siblingsUnder3: 6 }, 'siblingsUnder3')).toBe('range|0|5')
    expect(field({ additionalBornChildren: 4 }, 'additionalBornChildren')).toBe(
      'range|0|3',
    )
  })

  it('limits the survivor pension inputs', () => {
    const field = (override: Record<string, unknown>, name: string) =>
      check(survivorPensionSchema, { ...survivor, ...override }, name)
    expect(field({ ownNetIncome: 20_001 }, 'ownNetIncome')).toBe('range|0|20000')
    expect(field({ orphanChildren: 1.5 }, 'orphanChildren')).toBe('wholeNumber')
    expect(
      survivorPensionSchema.safeParse({ ...survivor, pensionType: 'medium' }).success,
    ).toBe(false)
  })
})

describe('social benefit forms', () => {
  const bafoeg = {
    studentAge: 22,
    livesWithParents: false,
    insurance: 'student',
    childrenUnder14: 0,
    parentsMarried: true,
    parentsAnnualIncome: 50_000,
    otherChildrenOfParents: 0,
    ownMonthlyGross: 0,
    assets: 0,
  }
  const repayment = {
    loanAmount: 10_000,
    monthlyInstalment: 130,
    studyEndYear: 2030,
    earlyRepaymentAmount: 0,
  }
  const support = {
    householdType: 'single',
    age: 35,
    partnerAge: 35,
    childrenUnder6: 0,
    children6to13: 0,
    children14to17: 0,
    childrenUnder7: 0,
    childrenUnder16: 0,
    isPregnant: false,
    housingCosts: 500,
    monthlyGrossEarnings: 0,
    monthlyNetEarnings: 0,
    otherIncome: 0,
    assets: 0,
  }
  const assets = {
    age: 35,
    hasPartner: false,
    partnerAge: 35,
    childrenCount: 0,
    assets: 8000,
  }
  const field = (
    schema: { safeParse: (value: unknown) => Parameters<typeof messageFor>[0] },
    value: Record<string, unknown>,
    name: string,
  ) => messageFor(schema.safeParse(value), name)

  it('accepts the defaults of every form', () => {
    expect(bafoegSchema.safeParse(bafoeg).success).toBe(true)
    expect(bafoegRepaymentSchema.safeParse(repayment).success).toBe(true)
    expect(basicIncomeSupportSchema.safeParse(support).success).toBe(true)
    expect(protectedAssetsSchema.safeParse(assets).success).toBe(true)
  })

  it('limits the BAföG inputs', () => {
    const check = (override: Record<string, unknown>, name: string) =>
      field(bafoegSchema, { ...bafoeg, ...override }, name)
    expect(check({ studentAge: 15 }, 'studentAge')).toBe('range|16|70')
    expect(check({ parentsAnnualIncome: -1 }, 'parentsAnnualIncome')).toBe(
      'range|0|1000000',
    )
    expect(check({ childrenUnder14: 1.5 }, 'childrenUnder14')).toBe('wholeNumber')
    expect(bafoegSchema.safeParse({ ...bafoeg, insurance: 'none' }).success).toBe(false)
  })

  it('requires an instalment of at least 130 €', () => {
    const check = (override: Record<string, unknown>, name: string) =>
      field(bafoegRepaymentSchema, { ...repayment, ...override }, name)
    expect(check({ monthlyInstalment: 129 }, 'monthlyInstalment')).toBe('range|130|10000')
    expect(check({ monthlyInstalment: 130 }, 'monthlyInstalment')).toBeNull()
    expect(check({ studyEndYear: 1999 }, 'studyEndYear')).toBe('range|2000|2080')
  })

  it('asks for the partner age only for couples', () => {
    const check = (override: Record<string, unknown>) =>
      field(
        basicIncomeSupportSchema,
        { ...support, partnerAge: Number.NaN, ...override },
        'partnerAge',
      )
    expect(check({})).toBeNull()
    expect(check({ householdType: 'couple' })).toBe('invalid')
    expect(check({ householdType: 'couple', partnerAge: 17 })).toBe('range|18|100')
  })

  it('checks the children counts of single parents against the number of children', () => {
    const parent = { ...support, householdType: 'singleParent', children6to13: 2 }
    const check = (override: Record<string, unknown>, name: string) =>
      field(basicIncomeSupportSchema, { ...parent, ...override }, name)
    expect(check({ childrenUnder7: 0, childrenUnder16: 2 }, 'childrenUnder16')).toBeNull()
    expect(check({ childrenUnder7: 0, childrenUnder16: 3 }, 'childrenUnder16')).toBe(
      'range|0|2',
    )
    expect(check({ childrenUnder7: 2, childrenUnder16: 1 }, 'childrenUnder7')).toBe(
      'childrenUnder7TooHigh',
    )
    // not needed for other households
    expect(
      field(
        basicIncomeSupportSchema,
        { ...support, childrenUnder7: Number.NaN },
        'childrenUnder7',
      ),
    ).toBeNull()
  })

  it('asks for the partner age of the asset check only with a partner', () => {
    const check = (override: Record<string, unknown>) =>
      field(
        protectedAssetsSchema,
        { ...assets, partnerAge: Number.NaN, ...override },
        'partnerAge',
      )
    expect(check({})).toBeNull()
    expect(check({ hasPartner: true })).toBe('invalid')
  })
})

describe('error message localisation', () => {
  const messages = {
    range: 'Bitte geben Sie einen Wert zwischen {0} und {1} an.',
    wholeNumber: 'Bitte geben Sie eine ganze Zahl an.',
  }
  const error = (message: string) => ({ type: 'custom', message })

  it('fills the range placeholders with locale-formatted limits', () => {
    expect(
      localizeFieldError(error('range|2000|50000'), messages, 'de-DE')?.message,
    ).toBe('Bitte geben Sie einen Wert zwischen 2.000 und 50.000 an.')
    expect(
      localizeFieldError(
        error('range|2000|50000'),
        { range: 'Between {0} and {1}.' },
        'en-GB',
      )?.message,
    ).toBe('Between 2,000 and 50,000.')
  })

  it('translates plain keys and passes missing errors through', () => {
    expect(localizeFieldError(error('wholeNumber'), messages)?.message).toBe(
      messages.wholeNumber,
    )
    expect(localizeFieldError(undefined, messages)).toBeUndefined()
  })
})
