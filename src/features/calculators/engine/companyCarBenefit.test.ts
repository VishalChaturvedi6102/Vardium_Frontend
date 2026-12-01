import { describe, expect, it } from 'vitest'
import {
  calculateCompanyCarBenefit,
  type CompanyCarInput,
} from '@/features/calculators/engine/companyCarBenefit'

const baseInput: CompanyCarInput = {
  listPrice: 50_000,
  carType: 'combustion',
  oneWayCommuteKm: 20,
  monthlyOwnContribution: 0,
}

const benefitFor = (override: Partial<CompanyCarInput>) =>
  calculateCompanyCarBenefit({ ...baseInput, ...override })

describe('company car benefit (1 % method)', () => {
  it('charges 1 % for private use and 0.03 % per commute km for combustion cars', () => {
    // 50,000 × 1 % = 500; 50,000 × 0.03 % × 20 km = 300
    expect(benefitFor({})).toEqual({
      privateUseBenefit: 500,
      commuteBenefit: 300,
      monthlyBenefit: 800,
      annualBenefit: 9600,
    })
  })

  it('rounds the list price down to full 100 €', () => {
    expect(benefitFor({ listPrice: 50_099 })).toEqual(benefitFor({ listPrice: 50_000 }))
  })

  it('charges 0.25 % and 0.0075 % per km for electric cars up to 100,000 €', () => {
    // 125 + 50,000 × 0.0075 % × 20 = 75
    expect(benefitFor({ carType: 'electric' }).monthlyBenefit).toBe(200)
    // 250 + 100,000 × 0.0075 % × 20 = 150
    expect(benefitFor({ carType: 'electric', listPrice: 100_000 }).monthlyBenefit).toBe(
      400,
    )
  })

  it('charges the 0.5 % rates for electric cars above 100,000 €', () => {
    // 600 + 120,000 × 0.015 % × 20 = 360
    expect(benefitFor({ carType: 'electric', listPrice: 120_000 }).monthlyBenefit).toBe(
      960,
    )
  })

  it('charges 0.5 % and 0.015 % per km for qualifying plug-in hybrids', () => {
    // 300 + 60,000 × 0.015 % × 10 = 90
    expect(
      benefitFor({ carType: 'hybrid', listPrice: 60_000, oneWayCommuteKm: 10 })
        .monthlyBenefit,
    ).toBe(390)
  })

  it('charges only the private use share without a commute', () => {
    expect(benefitFor({ oneWayCommuteKm: 0 })).toMatchObject({
      commuteBenefit: 0,
      monthlyBenefit: 500,
    })
  })

  it('lowers the benefit by the own contribution, but never below zero', () => {
    expect(benefitFor({ monthlyOwnContribution: 100 }).monthlyBenefit).toBe(700)
    expect(benefitFor({ monthlyOwnContribution: 5000 }).monthlyBenefit).toBe(0)
  })
})
