// Inheritance and gift tax (ErbStG §§ 10, 13, 14, 15, 16, 17, 19), private assets only. Business
// assets (§ 13a) are not modelled: the Federal Constitutional Court is still deciding on them.
// Source: gesetze-im-internet.de; verify the amounts when the law changes.
export type InheritanceTaxClass = 'I' | 'II' | 'III'

type RelationshipRule = { taxClass: InheritanceTaxClass; allowance: number }

// Parents and grandparents are class I only for inheritances (§ 15 Abs. 1)
const parentRule = {
  inheritance: { taxClass: 'I', allowance: 100_000 },
  gift: { taxClass: 'II', allowance: 20_000 },
} as const

const sameForBoth = (rule: RelationshipRule) => ({ inheritance: rule, gift: rule })

export const relationshipRules = {
  spouse: sameForBoth({ taxClass: 'I', allowance: 500_000 }),
  child: sameForBoth({ taxClass: 'I', allowance: 400_000 }),
  grandchild: sameForBoth({ taxClass: 'I', allowance: 200_000 }),
  // The parent of the grandchild has died: the grandchild takes the place of the child
  grandchildOfDeceasedChild: sameForBoth({ taxClass: 'I', allowance: 400_000 }),
  parent: parentRule,
  sibling: sameForBoth({ taxClass: 'II', allowance: 20_000 }),
  nieceNephew: sameForBoth({ taxClass: 'II', allowance: 20_000 }),
  inLaw: sameForBoth({ taxClass: 'II', allowance: 20_000 }),
  divorcedSpouse: sameForBoth({ taxClass: 'II', allowance: 20_000 }),
  other: sameForBoth({ taxClass: 'III', allowance: 20_000 }),
} as const

export const inheritanceTax = {
  // Special pension allowance of an inheritance (§ 17)
  spousePensionAllowance: 256_000,
  childPensionAllowances: [
    { maxAge: 5, amount: 52_000 },
    { maxAge: 10, amount: 41_000 },
    { maxAge: 15, amount: 30_700 },
    { maxAge: 20, amount: 20_500 },
    { maxAge: 27, amount: 10_300 },
  ],
  // Exempt household goods (§ 13 Nr. 1): class I, and the other classes
  householdGoodsClassI: 41_000,
  householdGoodsOtherClasses: 12_000,
  // Family home inherited by a child is exempt up to this living area (§ 13 Nr. 4c)
  familyHomeChildAreaLimit: 200,
  // Lump sum for funeral and settlement costs of an inheritance, without receipts (§ 10 Abs. 5 Nr. 3)
  funeralLumpSum: 15_000,
  // The taxable amount is rounded down to full 100 euros (§ 10 Abs. 1)
  roundingStep: 100,
  // With earlier acquisitions the tax is at most half of the new acquisition (§ 14 Abs. 3)
  maximumShareOfAcquisition: 0.5,
  // Rates in percent by upper limit of the taxable amount (§ 19 Abs. 1)
  rateBrackets: [
    { upTo: 75_000, I: 7, II: 15, III: 30 },
    { upTo: 300_000, I: 11, II: 20, III: 30 },
    { upTo: 600_000, I: 15, II: 25, III: 30 },
    { upTo: 6_000_000, I: 19, II: 30, III: 30 },
    { upTo: 13_000_000, I: 23, II: 35, III: 50 },
    { upTo: 26_000_000, I: 27, II: 40, III: 50 },
    { upTo: Number.POSITIVE_INFINITY, I: 30, II: 43, III: 50 },
  ],
  // Transition zone (§ 19 Abs. 3): the extra tax of a higher bracket is only charged on this share
  // of the amount above the lower limit, for rates up to 30 % and above
  transitionShareUpTo30Percent: 0.5,
  transitionShareAbove30Percent: 0.75,
} as const
