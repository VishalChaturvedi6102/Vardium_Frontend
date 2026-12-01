import type { Messages } from '@/i18n/locales/de'

// Deduction labels shared by the gross-net result blocks
const deductionResults = {
  wageTax: 'Wage tax',
  solidaritySurcharge: 'Solidarity surcharge',
  churchTax: 'Church tax',
  pension: 'Pension insurance',
  unemployment: 'Unemployment insurance',
  health: 'Health insurance',
  care: 'Care insurance',
  totalDeductions: 'Total deductions',
}

// Inputs shared by the gross-net and company pension calculators
// Shared by inheritance and gift tax, which use one form.
const acquisitionFields = {
  relationship: 'Relationship',
  assetValue: 'Value of the acquisition',
  debts: 'Debts and liabilities',
  householdGoodsValue: 'Of which household goods and movables',
  familyHomeValue: 'Of which owner-occupied family home',
  familyHomeAreaSqm: 'Living area of the family home (m²)',
  isFamilyHomeKept: 'I will live in the family home myself for at least ten years',
  previousAcquisitions: 'Earlier acquisitions from the same person (last 10 years)',
  heirAge: 'Age of the heir',
  spousePensionCapital: 'Capital value of survivor benefits (e.g. widow’s pension)',
}

const acquisitionHints = {
  assetValue:
    'Real estate at its market value under the valuation act. Business assets are not considered.',
  householdGoodsValue: 'Exempt up to €41,000 (tax class I) or €12,000 (other classes).',
  previousAcquisitions:
    'The acquisitions are added together; the tax already due on them is deducted.',
  heirAge: 'Children up to 27 years get an additional pension allowance.',
  spousePensionCapital: 'Reduces the special pension allowance of €256,000.',
}

const acquisitionResults = {
  taxClass: 'Tax class',
  allowance: 'Allowance',
  exemptAmount: 'Exempt assets',
  taxableAmount: 'Taxable acquisition',
  taxRate: 'Tax in % of the acquisition',
  amountAfterTax: 'Assets after tax',
}

const employeeFields = {
  period: 'Accounting period',
  grossAmount: 'Gross salary',
  taxYear: 'Tax year',
  taxClass: 'Tax class',
  federalState: 'Federal state',
  hasChurchTax: 'Subject to church tax',
  age: 'Age',
  childrenCount: 'Number of children under 25',
  childAllowanceCount: 'Child allowances (counter)',
  healthInsuranceType: 'Health insurance',
  privateMonthlyPremium: 'Private monthly premium (health and care insurance)',
  hasEmployerSubsidy: 'Employer subsidy to private health insurance',
  healthAdditionalRatePercent: 'Health fund additional contribution',
  isPensionInsured: 'Compulsorily insured in statutory pension insurance',
  isUnemploymentInsured: 'Compulsorily insured in unemployment insurance',
  annualTaxAllowance: 'Tax-free allowance per year (tax card)',
  monthlyNonCashBenefit: 'Non-cash benefit per month (e.g. company car)',
}

const employeeHints = {
  taxYear: 'The tax and contribution values of the chosen year apply.',
  federalState:
    'Sets the church tax rate (8% in Baden-Württemberg and Bavaria, otherwise 9%) and the care insurance rules in Saxony.',
  age: 'From age 23, childless employees pay a surcharge on care insurance.',
  childrenCount:
    'For care insurance: your contribution rate drops from the 2nd child under 25.',
  childAllowanceCount:
    'As on the tax card (0.5 per parent). Affects solidarity surcharge and church tax.',
  healthInsuranceType:
    'Voluntarily insured employees are calculated like compulsorily insured ones.',
  privateMonthlyPremium: 'Total premium of your plan, including care insurance.',
  hasEmployerSubsidy:
    'The subsidy is half of the premium, at most the employer share of statutory health insurance.',
  healthAdditionalRatePercent:
    'Average: 2.5% (2025), 2.9% (2026). For privately insured employees it sets the cap of the employer subsidy.',
  annualTaxAllowance:
    'Registered allowance, e.g. for work-related expenses. Lowers wage tax, not social contributions.',
  monthlyNonCashBenefit: 'Taxed and charged social contributions, but not paid out.',
}

export const en: Messages = {
  meta: {
    title: 'Vardium – Financial & Insurance Broker',
    description:
      'Vardium – independent financial and insurance broker in Hamburg and digitally nationwide. Personal advice, fair terms, over 100 partners.',
  },
  language: { label: 'Language' },
  navigation: {
    'about-us': 'About us',
    services: 'Services',
    calculators: 'Calculators',
    'depot-opening': 'Depot',
    contact: 'Contact',
    imprint: 'Legal notice',
    'privacy-policy': 'Privacy policy',
    'cookie-settings': 'Cookie settings',
    'initial-information': 'Initial information',
    disclaimer: 'Disclaimer',
  },
  layout: {
    skipToContent: 'Skip to content',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    desktopNavigation: 'Main navigation',
    mobileNavigation: 'Main navigation (mobile)',
    appointment: 'Book',
  },
  footer: {
    companyDescription:
      'Vardium is your independent financial and insurance broker from Hamburg: honest advice, transparent terms and solutions that fit your life – in person and digitally nationwide.',
    navigationTitle: 'Navigation',
    legalTitle: 'Legal',
    rightsReserved: 'All rights reserved.',
  },
  cookieBanner: {
    ariaLabel: 'Cookie notice',
    title: 'Your privacy matters to us',
    description:
      'We use cookies to give you the best possible experience on our website.',
    acceptAll: 'Accept all',
    necessaryOnly: 'Necessary only',
  },
  hero: {
    imageAlt: 'Your advisor – independent financial and insurance broker',
    headlineFirstLine: 'Your finances.',
    headlineSecondLine: 'Independent advice.',
    description:
      'Holistic wealth planning, tailored protection and transparent terms – personally here for you in Hamburg and digitally nationwide.',
    primaryCta: 'Request a consultation',
    secondaryCta: 'Go to calculators',
  },
  services: {
    title: 'Our core services',
    learnMore: 'Learn more',
    items: {
      insurance: {
        title: 'Insurance',
        tagline: 'Protection with common sense',
        description:
          'Optimal protection for health, family & assets – based on your needs, without over-insuring.',
        shortDescription: 'Cover that fits, without over-insuring.',
      },
      'retirement-provision': {
        title: 'Retirement provision',
        tagline: 'Secure your retirement',
        description:
          'Tax-optimised retirement planning (company pension, Rürup, private pension) with a plan to close the pension gap.',
        shortDescription: 'Tax-smart provision for retirement.',
      },
      investments: {
        title: 'Investments & depots',
        tagline: 'Evidence-based wealth building',
        description:
          'Scientifically sound ETF & fund portfolios with low costs and transparent returns.',
        shortDescription: 'Low-cost ETF and fund portfolios.',
      },
      'property-financing': {
        title: 'Mortgage financing',
        tagline: 'Secure top interest rates',
        description:
          'The best rates from a daily comparison of more than 400 regional and national lenders.',
        shortDescription: 'Best rates from 400+ lenders.',
      },
      'personal-loan': {
        title: 'Personal loan',
        tagline: 'Flexible financial room',
        description:
          'Attractive instalment loans for debt consolidation, renovation or personal wishes at reliable best terms.',
        shortDescription: 'Instalment loans at reliable terms.',
      },
    },
  },
  calculators: {
    title: 'Financial & comparison calculators',
    startCalculator: 'Start calculator',
    pagination: {
      label: 'Calculator pages',
      previous: 'Previous page',
      next: 'Next page',
      page: 'Page',
      of: 'of',
    },
    groups: {
      salaryAndTax: 'Salary & taxes',
      retirement: 'Retirement & pensions',
      health: 'Health insurance',
      financing: 'Financing & saving',
      benefits: 'Social benefits',
      otherTaxes: 'Other taxes',
    },
    items: {
      'brutto-netto': {
        title: 'Gross-to-net',
        description:
          'Your actual net salary after taxes and social contributions, for every tax class.',
        shortDescription: 'Your net salary after all deductions.',
        category: 'Tax years 2025 & 2026',
      },
      'gkv-vs-pkv': {
        title: 'Public vs. private',
        description:
          'Statutory or private? Compare your contributions and find the better choice for you.',
        shortDescription: 'Statutory vs. private compared.',
        category: 'Comparison',
      },
      'gkv-vergleich': {
        title: 'Fund comparison',
        description:
          'Compare health fund additional rates and save real money every single year.',
        shortDescription: 'Compare additional rates and save.',
        category: 'Health funds',
      },
      bav: {
        title: 'Company pension',
        description:
          'Company pension with state subsidy and employer top-up: your real net cost.',
        shortDescription: 'Your net cost of a company pension.',
        category: 'Subsidy check',
      },
      'ruerup-steuervorteil': {
        title: 'Rürup tax benefit',
        description:
          'Find out how much tax you save every year with a basic pension (Rürup) contract.',
        shortDescription: 'Tax savings from a basic pension.',
        category: 'Tax savings',
      },
      fondssparplan: {
        title: 'Fund savings plan',
        description:
          'Simulate your wealth growth with compound interest over your chosen term.',
        shortDescription: 'Wealth growth with compound interest.',
        category: 'Compound interest',
      },
      baufinanzierung: {
        title: 'Mortgage',
        description:
          'Work out the monthly rate, fixed-rate period and remaining debt of your mortgage.',
        shortDescription: 'Rate, fixed period and remaining debt.',
        category: 'Rate & interest',
      },
      privatkredit: {
        title: 'Personal loan',
        description:
          'Calculate the rate, interest cost and total repayment of your instalment loan.',
        shortDescription: 'Rate and total cost of your loan.',
        category: 'Instalment loan',
      },
      rentenrechner: {
        title: 'Pension calculator',
        description: 'Your expected statutory pension and the gap to your last salary.',
        shortDescription: 'Estimate your pension and the pension gap.',
        category: 'Forecast',
      },
      rentenpunkte: {
        title: 'Pension points',
        description:
          'How many pension points your income earns and what they are worth today.',
        shortDescription: 'Pension points and pension value.',
        category: 'Pension value 2026',
      },
      'riester-rente': {
        title: 'Riester pension',
        description:
          'Allowances, minimum own contribution and tax advantage of the Riester subsidy at a glance.',
        shortDescription: 'Allowances and tax advantage.',
        category: 'Subsidy check',
      },
      pendlerpauschale: {
        title: 'Commuter allowance',
        description: 'Distance allowance and estimated tax saving for your way to work.',
        shortDescription: 'Tax saving for your commute.',
        category: 'Tax years 2025 & 2026',
      },
      arbeitslosengeld: {
        title: 'Unemployment benefit',
        description:
          'Amount and duration of your unemployment benefit by tax class, children and insurance period.',
        shortDescription: 'Estimate amount and duration.',
        category: 'Income replacement',
      },
      kurzarbeitergeld: {
        title: 'Short-time work allowance',
        description: 'How much short-time work allowance you get at a reduced salary.',
        shortDescription: 'Compensation for lost pay.',
        category: 'Income replacement',
      },
      elterngeld: {
        title: 'Parental allowance',
        description:
          'Basic parental allowance and ElterngeldPlus with sibling bonus and multiple-birth surcharge.',
        shortDescription: 'Basic and ElterngeldPlus.',
        category: 'Family',
      },
      witwenrente: {
        title: 'Widow’s pension',
        description:
          'Large or small widow’s pension after the offset of your own income.',
        shortDescription: 'Pension after income offset.',
        category: 'Survivor’s pension',
      },
      bafoeg: {
        title: 'BAföG (student grant)',
        description:
          'Your monthly BAföG amount by parents’ income, own income and assets.',
        shortDescription: 'Calculate your BAföG entitlement.',
        category: 'Student funding',
      },
      'bafoeg-rueckzahlung': {
        title: 'BAföG repayment',
        description: 'Instalment, duration and waiver when repaying your BAföG loan.',
        shortDescription: 'Instalment and duration of repayment.',
        category: 'Repayment',
      },
      grundsicherung: {
        title: 'Basic income support (Bürgergeld)',
        description:
          'Your expected entitlement to Grundsicherungsgeld, formerly Bürgergeld, with rent, income and assets.',
        shortDescription: 'Entitlement to Grundsicherungsgeld.',
        category: 'As of 2026',
      },
      schonvermoegen: {
        title: 'Protected assets',
        description:
          'How much of your assets stay protected under Grundsicherungsgeld, by age and household.',
        shortDescription: 'Protected assets by age.',
        category: 'As of 2026',
      },
      erbschaftsteuer: {
        title: 'Inheritance tax',
        description:
          'The tax on your inheritance by relationship, allowances and tax class.',
        shortDescription: 'Calculate inheritance tax.',
        category: 'As of 2026',
      },
      schenkungsteuer: {
        title: 'Gift tax',
        description: 'The tax on gifts with personal allowances and the ten-year rule.',
        shortDescription: 'Calculate gift tax.',
        category: 'As of 2026',
      },
      gewerbesteuer: {
        title: 'Trade tax',
        description:
          'Trade tax with allowance, add-backs and the credit against income tax.',
        shortDescription: 'Calculate trade tax.',
        category: 'As of 2026',
      },
    },
  },
  advisor: {
    title: 'Your personal advisor',
    role: 'Founder & certified broker',
    region: 'Hamburg & nationwide',
    biography:
      'Financial advice is built on trust. As an independent broker, I am 100% on your side – not on the side of banks or corporations. My goal is to make complex financial topics easy to understand and to find solutions that truly fit your life goals.',
    quote:
      '“True independence means recommending only the solutions I would also recommend to my own family.”',
    credentials: [
      'Licensed under § 34d & § 34f para. 1 GewO',
      'Free choice of products without corporate ties',
      'Transparent documentation & service guarantee',
    ],
    learnMore: 'Learn more about me',
  },
  process: {
    title: 'Reach your goals in 3 steps',
    items: {
      'first-contact': {
        title: 'Get in touch',
        description:
          'A short, non-binding initial conversation (by phone or video) to learn about your situation and wishes.',
      },
      'analysis-and-advice': {
        title: 'Analysis & advice',
        description:
          'Transparent review of your needs, market comparison across 100+ partners and tailored offers.',
      },
      'implementation-and-support': {
        title: 'Implementation & support',
        description:
          'Smooth digital handling and lasting support through all life changes and insurance claims.',
      },
    },
  },
  contact: {
    title: 'Request a consultation',
    channels: {
      phone: 'Direct phone contact',
      email: 'Email enquiry',
      office: 'Advisory office',
    },
    topics: {
      insurance: 'Insurance check & optimisation',
      'retirement-provision': 'Retirement provision & pension (company pension, Rürup)',
      investments: 'Investments & depot strategy',
      'property-financing': 'Mortgage financing & rate comparison',
      'personal-loan': 'Personal loan & debt consolidation',
      other: 'Other request',
    },
    form: {
      fullName: 'Name (first and last name) *',
      fullNamePlaceholder: 'e.g. Julia Schneider',
      email: 'Email address *',
      emailPlaceholder: 'name@example.com',
      phone: 'Phone number (optional)',
      phonePlaceholder: '+49 170 1234567',
      consultationTopic: 'Your consultation topic *',
      consultationTopicPlaceholder: 'Please select a topic',
      message: 'Your message / wishes',
      messagePlaceholder: 'How can we best support you?',
      privacyConsent:
        'I consent to the processing of my data in accordance with the privacy policy. Consent can be withdrawn at any time. *',
      submit: 'Send message',
      submitting: 'Sending …',
    },
    validation: {
      fullName: 'Please enter your first and last name.',
      email: 'Please enter a valid email address.',
      phone: 'Please enter a valid phone number.',
      consultationTopic: 'Please select a consultation topic.',
      message: 'Please keep your message under 1,000 characters.',
      privacyConsent: 'Please agree to the privacy policy.',
    },
    success: {
      title: 'Thank you for your enquiry!',
      description:
        'We will get back to you personally as soon as possible to arrange the initial consultation.',
    },
  },
  calculatorPages: {
    backToCalculators: 'All calculators',
    inputsTitle: 'Your details',
    resultsTitle: 'Your result',
    incompleteInputs: 'Fill in your details and click "Calculate" to see your result.',
    calculate: 'Calculate',
    editInputs: 'Edit details',
    outdatedResult: 'Details changed – please calculate again.',
    disclaimer: 'Non-binding calculation, not financial advice.',
    requestConsultation: 'Request a consultation',
    units: { years: 'years', months: 'months', hours: 'h/week', kilometers: 'km' },
    validation: {
      invalid: 'Please enter a valid number.',
      range: 'Please enter a value between {0} and {1}.',
      wholeNumber: 'Please enter a whole number.',
      halfStep: 'Please enter a number in steps of 0.5 (e.g. 0, 0.5, 1).',
      savingsRequired: 'Please enter an initial capital or a monthly savings amount.',
      conversionTooHigh:
        'The salary conversion may be at most half of your gross salary.',
      equityTooHigh: 'Your equity already covers the purchase price including costs.',
      partTimeGrossOutOfRange:
        'The part-time gross would be outside {0} to {1} € per month.',
      actualGrossTooHigh: 'The actual pay must not be higher than the target pay.',
      childrenUnder7TooHigh: 'Children under 7 cannot outnumber children under 16.',
    },
    fondssparplan: {
      fields: {
        initialCapital: 'Initial capital',
        monthlySavings: 'Monthly savings',
        termYears: 'Term',
        annualReturnPercent: 'Expected return p.a.',
        annualFundCostsPercent: 'Fund costs p.a. (TER)',
        hasTaxApplied: 'Include taxes (equity funds)',
      },
      results: {
        finalCapital: 'Final capital',
        totalDeposits: 'Deposits',
        totalGains: 'Gains',
        estimatedTax: 'Estimated tax',
        finalCapitalAfterTax: 'Final capital after tax',
      },
      taxNote:
        '25% flat tax plus solidarity surcharge, 30% partial exemption, €1,000 saver allowance, sale at the end of the term.',
    },
    baufinanzierung: {
      fields: {
        purchasePrice: 'Purchase price',
        equity: 'Equity',
        closingCostPercent: 'Closing costs',
        nominalRatePercent: 'Interest rate p.a.',
        initialRepaymentPercent: 'Initial repayment p.a.',
        fixedRatePeriodYears: 'Fixed-rate period',
      },
      results: {
        monthlyPayment: 'Monthly payment',
        loanAmount: 'Loan amount',
        interestPaid: 'Interest during fixed period',
        remainingDebt: 'Remaining debt after fixed period',
        yearsToRepay: 'Fully repaid after approx.',
      },
    },
    privatkredit: {
      fields: {
        loanAmount: 'Loan amount',
        nominalRatePercent: 'Interest rate p.a.',
        termMonths: 'Term',
      },
      results: {
        monthlyPayment: 'Monthly payment',
        totalInterest: 'Total interest cost',
        totalRepayment: 'Total repayment',
        effectiveRate: 'Effective annual rate',
      },
    },
    rentenrechner: {
      fields: {
        currentPoints: 'Current pension points',
        birthYear: 'Year of birth',
        annualGross: 'Current annual gross salary',
        salaryGrowthPercent: 'Possible salary increase per year',
        inflationPercent: 'Inflation rate per year',
        pensionAdjustmentPercent: 'Pension adjustment per year',
      },
      hints: {
        currentPoints:
          'Shown in your pension information or your online account at the German Pension Insurance.',
        birthYear: 'Sets the regular retirement age (67 from birth year 1964).',
        inflationPercent: 'Historical average: about 2%.',
        pensionAdjustmentPercent:
          'Average wage and contribution ceiling grow at the same rate in this calculation.',
      },
      results: {
        monthlyPensionToday: 'Expected pension (today’s purchasing power)',
        pensionGap: 'Pension gap (today’s purchasing power)',
        lastMonthlyGross: 'Last monthly gross (today’s purchasing power)',
        monthlyPension: 'Expected pension (future euros)',
        totalPoints: 'Pension points at retirement',
        retirementAge: 'Regular retirement age',
      },
      note: 'Estimate with the pension value of €42.52 (from July 2026) and your assumptions. Gross is compared with gross: taxes and health insurance of pensioners are not deducted.',
    },
    rentenpunkte: {
      fields: {
        annualGross: 'Annual gross income',
        years: 'Years with this income',
      },
      results: {
        monthlyPension: 'Monthly pension from these points',
        totalPoints: 'Total pension points',
        pointsPerYear: 'Pension points per year',
      },
      note: 'One point equals a year with average earnings (2026: €51,944). Only income up to the contribution ceiling of €101,400 counts. Pension value: €42.52 per point and month (from 1 July 2026).',
    },
    'riester-rente': {
      fields: {
        annualGross: 'Income subject to contributions last year',
        childrenBorn2007OrEarlier: 'Children born in 2007 or earlier',
        childrenBorn2008OrLater: 'Children born in 2008 or later',
      },
      hints: {
        annualGross: '4% of it, minus the allowances, is your minimum own contribution.',
        childrenBorn2007OrEarlier:
          '€185 allowance per child with a claim to child benefit.',
        childrenBorn2008OrLater:
          '€300 allowance per child with a claim to child benefit.',
      },
      results: {
        ownContribution: 'Minimum own contribution per year',
        allowances: 'Allowances per year',
        totalContribution: 'Total contribution per year (incl. allowances)',
        additionalTaxBenefit: 'Additional tax advantage per year',
        netCost: 'Actual cost per year',
      },
      note: 'Rules up to 2026 for one person; existing contracts keep them after the reform of 2027. The tax advantage is a rough estimate (individual assessment, lump sums for work-related and special expenses).',
    },
    pendlerpauschale: {
      fields: {
        taxYear: 'Tax year',
        oneWayKm: 'Distance home to workplace (one way)',
        workingDays: 'Working days per year',
        usesOwnCar: 'Travel by own car',
        otherWorkExpenses: 'Other work-related expenses per year',
        annualGross: 'Annual gross salary',
        taxClass: 'Tax class',
      },
      hints: {
        oneWayKm: 'Only full kilometres of the shortest road connection count.',
        usesOwnCar:
          'By public transport or as a passenger, the allowance is capped at €4,500 a year.',
        otherWorkExpenses:
          'All work-related expenses except the commute, e.g. work equipment or training.',
        annualGross: 'Basis for the estimate of the tax saving.',
      },
      results: {
        taxSaving: 'Estimated tax saving per year',
        allowance: 'Distance allowance per year',
        dailyAllowance: 'Allowance per working day',
        additionalDeduction: 'Deductible beyond the lump sum',
      },
      note: 'Allowance 2026: €0.38 per kilometre from the first kilometre; 2025: €0.30 up to 20 km, then €0.38. The tax saving is the wage tax difference for statutorily insured employees without children; it only arises where all work-related expenses exceed the employee lump sum of €1,230.',
    },
    arbeitslosengeld: {
      fields: {
        monthlyGross: 'Average gross salary per month',
        taxClass: 'Tax class',
        hasChild: 'Child in the household (child benefit entitlement)',
        age: 'Age',
        insuredMonths: 'Months in compulsory insurance in the last 5 years',
      },
      hints: {
        monthlyGross:
          'Average of the last 12 months before unemployment, without one-off payments such as severance.',
        taxClass:
          'The tax class at the start of the year in which the claim arises counts.',
        hasChild: 'With a child, the benefit is 67% instead of 60%.',
        insuredMonths:
          'At least 12 months are needed. From age 50 the duration rises at 30, 36 and 48 months.',
      },
      results: {
        monthlyAmount: 'Unemployment benefit per month',
        dailyAmount: 'Unemployment benefit per day',
        netPay: 'Flat-rate net pay per month',
        durationMonths: 'Entitlement period',
        totalAmount: 'Total entitlement (approx.)',
      },
      notEntitled:
        'Without at least 12 months in compulsory insurance there is usually no entitlement to unemployment benefit.',
      note: 'Estimate under §§ 147–153 SGB III: assessment pay up to €8,450 a month, minus 20% flat rate, wage tax and solidarity surcharge, of which 60% (67% with a child); a month counts 30 days. The employment agency decides bindingly; waiting periods and side income are not included.',
    },
    kurzarbeitergeld: {
      fields: {
        targetGross: 'Target pay (gross without loss of work)',
        actualGross: 'Actual pay (gross earned)',
        taxClass: 'Tax class',
        hasChild: 'Child in the household (child benefit entitlement)',
      },
      results: {
        monthlyAmount: 'Short-time work allowance per month',
        netDifference: 'Net pay difference',
        targetNetPay: 'Flat-rate net pay (target)',
        actualNetPay: 'Flat-rate net pay (actual)',
      },
      note: 'The short-time work allowance is 60% (67% with a child) of the net pay difference (§§ 105, 106 SGB III). Target and actual pay are rounded up to the next €20. One-off payments, overtime and side income are not included. Duration: up to 12 months, up to 24 months for ongoing short-time work until the end of 2026.',
    },
    elterngeld: {
      fields: {
        monthlyGross: 'Average gross salary per month before the birth',
        taxClass: 'Tax class',
        hasChurchTax: 'Subject to church tax',
        siblingsUnder3: 'Siblings under 3 in the household',
        siblingsUnder6: 'Siblings under 6 in the household',
        additionalBornChildren: 'Further children of a multiple birth',
      },
      hints: {
        monthlyGross:
          'Average of the 12 months before the birth (or before maternity leave).',
        siblingsUnder6: 'Including the siblings under 3.',
        additionalBornChildren: 'For twins: 1.',
      },
      results: {
        monthlyAmount: 'Basic parental allowance per month',
        plusAmount: 'ElterngeldPlus per month',
        netIncome: 'Net income under parental allowance rules',
        replacementRate: 'Replacement rate',
        siblingBonus: 'Sibling bonus (included)',
        multipleBirthSurcharge: 'Multiple-birth surcharge (included)',
      },
      note: 'For births in 2026: minimum €300, maximum €1,800 (an increase is planned but not in force yet). The net income is determined with flat rates (wage tax, solidarity surcharge, 8% church tax, 21% social contributions). No entitlement above €175,000 taxable income (couples combined). Income after the birth is not included.',
    },
    witwenrente: {
      fields: {
        deceasedMonthlyPension: 'Monthly pension of the deceased (gross)',
        pensionType: 'Type of widow’s pension',
        isOldLaw: 'Old law (marriage before 2002, one partner born before 2 Jan 1962)',
        ownNetIncome: 'Own net income per month',
        orphanChildren: 'Children entitled to an orphan’s pension',
      },
      hints: {
        deceasedMonthlyPension:
          'Pension the deceased received or would have received. Deductions, supplements and credited periods can differ.',
        pensionType:
          'Large pension: from age 47, with a child under 18 or if unable to work.',
        ownNetIncome: 'Earnings, own pensions and investment income, each net.',
      },
      results: {
        monthlyPension: 'Widow’s pension per month (from the 4th month)',
        firstThreeMonthsPension: 'For the first 3 months (Sterbevierteljahr)',
        grossPension: 'Pension before income offset',
        offsetAmount: 'Income offset',
        incomeAllowance: 'Allowance on own income',
      },
      note: 'Large widow’s pension 55% (60% under the old law), small widow’s pension 25% for at most 24 months (§§ 46, 67 SGB VI). Own income above 26.4 pension values is offset by 40% (§ 97 SGB VI). Pension splitting and the minimum marriage duration of one year are not checked.',
    },
    bafoeg: {
      fields: {
        studentAge: 'Age',
        livesWithParents: 'Living with parents',
        insurance: 'Health insurance',
        childrenUnder14: 'Own children under 14',
        parentsMarried: 'Parents married and living together',
        parentsAnnualIncome: 'Total income of the parents (per year)',
        otherChildrenOfParents: 'Other children of the parents without their own funding',
        ownMonthlyGross: 'Own gross earnings per month',
        assets: 'Own assets',
      },
      hints: {
        insurance:
          'Insured through the family: no supplement. Students in the statutory scheme: €137. Voluntarily insured, e.g. over 29: €233.',
        parentsAnnualIncome:
          'Shown in the parents’ tax assessment (“Summe der Einkünfte”). The second-to-last calendar year before the approval period counts.',
        otherChildrenOfParents: 'Siblings who do not receive BAföG themselves.',
        ownMonthlyGross: 'Up to €603 gross per month (mini job), BAföG stays unchanged.',
        assets:
          'Allowance: €15,000, from age 30 €45,000. The parents’ assets do not matter.',
      },
      results: {
        monthlyAmount: 'BAföG per month',
        grant: 'Of which grant',
        loan: 'Of which loan (interest-free)',
        need: 'Need',
        parentsOffset: 'Offset of the parents’ income',
        ownIncomeOffset: 'Offset of own income',
        assetsOffset: 'Offset of assets',
        childcareSupplement: 'Childcare supplement (included)',
      },
      note: 'For university students with the 2026 rates (maximum €992). The planned rise of the housing allowance to €440 is not in force yet. The parents’ income and taxes are estimated; the BAföG office decides bindingly.',
    },
    'bafoeg-rueckzahlung': {
      fields: {
        loanAmount: 'BAföG loan received',
        monthlyInstalment: 'Monthly instalment',
        studyEndYear: 'End of the standard period of study (year)',
        earlyRepaymentAmount: 'Debt you want to pay off early',
      },
      hints: {
        loanAmount: 'At universities, half of the BAföG support is a loan.',
        monthlyInstalment: 'At least €130. Higher instalments shorten the repayment.',
        studyEndYear: 'Repayment starts five years later.',
        earlyRepaymentAmount:
          'Optional. Partial payments of €500 or more, or the whole debt, earn a discount that grows with the amount.',
      },
      results: {
        repayableAmount: 'Amount to repay',
        instalments: 'Number of instalments',
        lastInstalment: 'Last instalment',
        waivedAmount: 'Waived amount',
        repaymentPeriod: 'Repayment from to',
        earlyPaymentAmount: 'To pay for early payoff',
        earlySaving: 'Discount for early payoff',
      },
      note: 'The loan is interest-free. At most €10,010 (77 instalments of €130) has to be repaid; debt beyond that is waived (§ 18 BAföG). The early-payoff discount follows the table of the loan ordinance; the Federal Office of Administration states the binding amount in its offer. Reduced instalments for low income are not included.',
    },
    grundsicherung: {
      fields: {
        householdType: 'Household',
        age: 'Age',
        partnerAge: 'Age of the partner',
        childrenUnder6: 'Children aged 0 to 5',
        children6to13: 'Children aged 6 to 13',
        children14to17: 'Children aged 14 to 17',
        childrenUnder7: 'Of these, children under 7',
        childrenUnder16: 'Of these, children under 16',
        isPregnant: 'Pregnant (after the 12th week)',
        housingCosts: 'Rent including heating',
        monthlyGrossEarnings: 'Gross earnings per month',
        monthlyNetEarnings: 'Net earnings per month',
        otherIncome: 'Other income (e.g. child benefit, maintenance, pension)',
        assets: 'Assets',
      },
      hints: {
        childrenUnder7: 'Single parents only: sets the additional need.',
        childrenUnder16: 'Single parents only: sets the additional need.',
        housingCosts:
          'Only reasonable costs count. In the first year they are capped at 1.5 times the local limit.',
        monthlyGrossEarnings: 'Sets the allowance on your earnings.',
        assets: 'A home, a reasonable car and household goods do not count.',
      },
      results: {
        monthlyBenefit: 'Grundsicherungsgeld per month',
        totalNeed: 'Total need',
        regelbedarf: 'Standard rate',
        additionalNeeds: 'Additional needs',
        housingCosts: 'Housing costs',
        countedIncome: 'Income counted',
      },
      assetsTooHigh:
        'Your assets are above the protected amount. They have to be used first before Grundsicherungsgeld is paid.',
      note: 'Estimate under the rules since 1 July 2026 with the 2026 standard rates; the 2027 rates are not set yet. Rent is taken as entered (local limits are not checked). Not included: hot-water additional need, education and participation, sanctions, housing benefit and child supplement.',
    },
    schonvermoegen: {
      fields: {
        age: 'Age',
        hasPartner: 'Partner in the household',
        partnerAge: 'Age of the partner',
        childrenCount: 'Children in the household',
        assets: 'Your assets',
      },
      results: {
        totalAllowance: 'Total protected assets',
        applicantAllowance: 'Allowance for you',
        partnerAllowance: 'Allowance for the partner',
        childrenAllowance: 'Allowance for the children',
        excessAssets: 'Assets to be used',
        freeAmount: 'Protected room left',
      },
      note: 'Allowance per person by age: up to 29 years €5,000, from 30 years €10,000, from 40 years €12,500, from 50 years €20,000 (§ 12 SGB II). For children the lowest amount is used (assumption). A reasonable car and a reasonable owner-occupied home are protected in addition.',
    },
    erbschaftsteuer: {
      fields: acquisitionFields,
      hints: {
        ...acquisitionHints,
        debts:
          'Debts of the estate, compulsory shares and legacies. Funeral costs are included as a €15,000 lump sum.',
        familyHomeValue:
          'Exempt for a spouse and, up to 200 m² of living area, for children – if you live in the family home yourself for ten years.',
      },
      results: { ...acquisitionResults, tax: 'Inheritance tax' },
      note: 'Estimate under the ErbStG for private assets. Parents and grandparents are tax class I for inheritances. Not included: business assets and shares in businesses (the relief is under constitutional review), assets abroad, care and maintenance allowances, equalisation of accrued gains. Enter real estate at its market value. The tax office decides bindingly.',
    },
    schenkungsteuer: {
      fields: acquisitionFields,
      hints: {
        ...acquisitionHints,
        debts: 'Debts taken over with the gift (e.g. a land charge).',
        familyHomeValue:
          'Exempt for a transfer between spouses if the couple lives in the home as their own residence.',
      },
      results: { ...acquisitionResults, tax: 'Gift tax' },
      note: 'Estimate under the ErbStG for private assets. For gifts, parents and grandparents are tax class II. The allowances renew every ten years. Not included: business assets, assets abroad, gifts with conditions and earmarked gifts. Enter real estate at its market value. The tax office decides bindingly.',
    },
    gewerbesteuer: {
      fields: {
        profit: 'Profit from the business per year',
        debtInterest: 'Interest on debts per year',
        movableRents: 'Rents and leases of movable assets',
        immovableRents: 'Rents and leases of real estate',
        licenseFees: 'Licence fees and rights granted',
        reductions: 'Reductions of the trade income',
        assessmentRate: 'Municipal rate (Hebesatz)',
        taxableIncome: 'Taxable income',
        otherIncome: 'Other positive income (not from the business)',
        isJointAssessment: 'Joint assessment',
      },
      hints: {
        profit: 'Profit under income tax rules, before trade tax.',
        debtInterest:
          'Interest, rents and licences are added up with weights; a quarter of the sum above €200,000 raises the trade income.',
        reductions: 'E.g. the reduction for property tax on business property.',
        assessmentRate:
          'Shown on your municipality’s notice. At least 200 %; a minimum of 280 % is planned from 2027.',
        taxableIncome: 'Needed for the credit against income tax.',
        otherIncome: 'Determines which part of the income tax falls on the business.',
      },
      results: {
        tradeTax: 'Trade tax',
        incomeTaxCredit: 'Credit against income tax',
        netBurden: 'Remaining burden',
        tradeIncome: 'Trade income',
        addBack: 'Add-backs',
        measureAmount: 'Tax measure amount',
        tradeTaxRate: 'Trade tax in % of profit',
      },
      note: 'For sole proprietors and partnerships (allowance €24,500, measure rate 3.5 %). The credit under § 35 EStG is limited to the trade tax actually paid and to the part of the income tax that falls on the business; solidarity surcharge and church tax are not considered. Not included: corporations, freelancers (not subject to trade tax), loss carry-forwards and further reductions.',
    },
    options: {
      taxClass: {
        '1': 'Tax class I',
        '2': 'Tax class II',
        '3': 'Tax class III',
        '4': 'Tax class IV',
        '5': 'Tax class V',
        '6': 'Tax class VI',
      },
      churchTax: {
        none: 'No church tax',
        '8': '8% (Bavaria, Baden-Württemberg)',
        '9': '9% (other states)',
      },
      assessment: { single: 'Individual assessment', joint: 'Joint assessment' },
      employmentStatus: { employee: 'Employed', selfEmployed: 'Self-employed' },
      period: { month: 'Month', year: 'Year' },
      bafoegInsurance: {
        family: 'Insured through the family',
        student: 'Statutory insurance (student)',
        voluntary: 'Voluntary statutory insurance',
        private: 'Private insurance',
      },
      householdType: {
        single: 'Single',
        singleParent: 'Single parent',
        couple: 'Couple',
      },
      inheritanceRelationship: {
        spouse: 'Spouse / registered partner',
        child: 'Child or stepchild',
        grandchild: 'Grandchild (parent alive)',
        grandchildOfDeceasedChild: 'Grandchild (parent deceased)',
        parent: 'Parents / grandparents',
        sibling: 'Siblings',
        nieceNephew: 'Niece / nephew',
        inLaw: 'Child-in-law, parents-in-law, stepparents',
        divorcedSpouse: 'Divorced spouse',
        other: 'Other persons (e.g. friends)',
      },
      survivorPensionType: {
        large: 'Large widow’s pension',
        small: 'Small widow’s pension',
      },
      taxYear: { '2026': '2026', '2025': '2025' },
      carType: {
        combustion: 'Combustion engine',
        hybrid: 'Plug-in hybrid (meets the requirements)',
        electric: 'Electric or fuel cell car',
      },
      healthInsuranceType: {
        statutory: 'Compulsorily insured (statutory)',
        voluntary: 'Voluntarily insured (statutory)',
        private: 'Privately insured',
      },
      federalState: {
        badenWuerttemberg: 'Baden-Württemberg',
        bayern: 'Bavaria',
        berlin: 'Berlin',
        brandenburg: 'Brandenburg',
        bremen: 'Bremen',
        hamburg: 'Hamburg',
        hessen: 'Hesse',
        mecklenburgVorpommern: 'Mecklenburg-Western Pomerania',
        niedersachsen: 'Lower Saxony',
        nordrheinWestfalen: 'North Rhine-Westphalia',
        rheinlandPfalz: 'Rhineland-Palatinate',
        saarland: 'Saarland',
        sachsen: 'Saxony',
        sachsenAnhalt: 'Saxony-Anhalt',
        schleswigHolstein: 'Schleswig-Holstein',
        thueringen: 'Thuringia',
      },
    },
    'brutto-netto': {
      fields: employeeFields,
      hints: employeeHints,
      results: {
        monthlyNet: 'Net salary per month',
        annualNet: 'Net salary per year',
        monthlyGross: 'Gross per month',
        ...deductionResults,
      },
      note: 'For employees with a regular monthly wage of €2,000 or more (no one-off payments or midijob). Tax-free allowance and non-cash benefit are included. Calculated with the BMF wage-tax procedure for the chosen tax year (2025 or 2026).',
      modes: {
        label: 'Calculation type',
        items: {
          'brutto-netto': 'Gross → net',
          'netto-brutto': 'Net → gross',
          arbeitgeberkosten: 'Employer cost',
          teilzeit: 'Part-time',
          firmenwagen: 'Company car',
        },
      },
      netToGross: {
        fields: { ...employeeFields, netAmount: 'Desired net salary' },
        hints: employeeHints,
        results: {
          monthlyGross: 'Required gross salary per month',
          annualGross: 'Required gross salary per year',
          monthlyNet: 'Net salary per month',
          ...deductionResults,
        },
        note: 'Finds the lowest gross that gives your desired net (gross from €2,000 to €50,000 per month). All other inputs work as in the gross-to-net calculator.',
        notReachable:
          'This net salary cannot be reached with a monthly gross of €2,000 to €50,000. Please adjust the value or your inputs.',
      },
      employerCost: {
        fields: employeeFields,
        hints: employeeHints,
        results: {
          totalEmployerCost: 'Employer cost per month',
          annualEmployerCost: 'Employer cost per year',
          monthlyGross: 'Gross per month',
          totalSocialSecurity: 'Employer share of social security',
          pension: 'Pension insurance (employer)',
          unemployment: 'Unemployment insurance (employer)',
          health: 'Health insurance (employer)',
          care: 'Care insurance (employer)',
          monthlyNet: 'Net salary of the employee',
        },
        note: 'Employer cost = gross plus the employer shares of social security. Levies (U1, U2, U3), the insolvency levy and accident insurance are not included.',
      },
      partTime: {
        fields: {
          ...employeeFields,
          grossAmount: 'Gross salary at current working hours',
          currentWeeklyHours: 'Current weekly working hours',
          newWeeklyHours: 'New weekly working hours',
        },
        hints: {
          ...employeeHints,
          newWeeklyHours:
            'Gross changes in proportion to the hours. More hours than before are possible too.',
        },
        results: {
          netDifference: 'Change in net salary per month',
          currentNet: 'Current net salary',
          changedNet: 'New net salary',
          changedGross: 'New gross salary',
          grossDifference: 'Change in gross salary',
        },
        note: 'Assumption: gross changes in proportion to the weekly hours, all other inputs stay the same.',
      },
      companyCar: {
        fields: {
          listPrice: 'Gross list price (new, incl. VAT)',
          carType: 'Drive type',
          oneWayCommuteKm: 'Distance home to workplace (one way)',
          monthlyOwnContribution: 'Own contribution per month',
        },
        hints: {
          listPrice: 'The price is rounded down to full €100.',
          carType:
            'Plug-in hybrid only with at least 80 km electric range or at most 50 g CO₂/km. Otherwise choose "Combustion engine".',
          monthlyOwnContribution:
            'Your own payments for using the car reduce the benefit.',
        },
        results: {
          monthlyBenefit: 'Non-cash benefit per month',
          annualBenefit: 'Non-cash benefit per year',
          privateUseBenefit: 'Of which private use',
          commuteBenefit: 'Of which commute',
        },
        note: '1 % method for cars acquired after 30 June 2025 (electric cars up to €100,000 at 0.25 %). Enter the amount in the gross-to-net calculator as non-cash benefit.',
      },
    },
    bav: {
      fields: {
        ...employeeFields,
        monthlyConversion: 'Salary conversion per month',
        employerSubsidyPercent: 'Employer subsidy',
      },
      hints: employeeHints,
      results: {
        netCost: 'Your net cost per month',
        totalContribution: 'Monthly contribution to the pension',
        employerSubsidy: 'Employer subsidy',
        savings: 'Savings from taxes and social contributions',
        netWithoutConversion: 'Net without company pension',
        netWithConversion: 'Net with company pension',
      },
      note: 'Tax-free up to 8%, free of social contributions up to 4% of the contribution ceiling (§ 3 No. 63 EStG). Taxation of the later pension is not included.',
    },
    'ruerup-steuervorteil': {
      fields: {
        taxableIncome: 'Taxable income (without Rürup)',
        assessment: 'Assessment',
        annualContribution: 'Rürup contribution per year',
        existingPensionContributions: 'Pension contributions already paid per year',
        churchTax: 'Church tax',
      },
      results: {
        taxSavings: 'Tax savings per year',
        deductibleAmount: 'Deductible amount',
        netCost: 'Actual cost per year',
        savingsRate: 'Savings as a share of the contribution',
      },
      note: 'In 2026 contributions are 100% deductible up to €30,826 (individual) or €61,652 (joint), including contributions to the statutory pension insurance.',
    },
    'gkv-vs-pkv': {
      fields: {
        monthlyIncome: 'Income per month',
        employmentStatus: 'Employment',
        healthAdditionalRatePercent: 'Health fund additional contribution',
        childrenCount: 'Number of children',
        privateMonthlyPremium: 'Your private quote per month (health and care)',
      },
      results: {
        statutoryOwnShare: 'Statutory: your contribution per month',
        privateOwnShare: 'Private: your contribution per month',
        monthlyDifference: 'Difference per month (statutory minus private)',
        annualDifference: 'Difference per year',
      },
      note: 'The statutory contribution is calculated exactly. The private side is based on your quote and is an estimate: premiums rise with age. Minimum contributions for the self-employed are not included.',
      notEligibleNote:
        'As an employee you can only switch to private insurance above the mandatory insurance limit of €77,400 per year.',
    },
    'gkv-vergleich': {
      fields: {
        monthlyIncome: 'Income per month',
        employmentStatus: 'Employment',
        currentRatePercent: 'Additional contribution of your current fund',
        newRatePercent: 'Additional contribution of the new fund',
      },
      results: {
        annualSavings: 'Savings per year',
        monthlySavings: 'Savings per month',
      },
      table: {
        title: 'Nationwide open health funds compared',
        fundColumn: 'Health fund',
        rateColumn: 'Additional rate',
        savingsColumn: 'Savings per year',
        asOf: 'Source: GKV-Spitzenverband. As of:',
      },
      note: 'Employees pay half of the additional contribution, the self-employed pay all of it. Switching is usually possible after 12 months, and a rate increase gives you a special right to cancel. Funds change their rates during the year.',
    },
  },
  aboutPage: {
    intro: {
      title: 'About us',
      lead: 'Vardium is your independent financial and insurance broker from Hamburg.',
      paragraphs: [
        'We believe good financial advice starts with listening. That is why we take the time to understand your situation – before we recommend a single product.',
        'As an independent broker we compare over 100 partners and recommend only what truly fits your goals – in person in Hamburg or conveniently online, nationwide.',
      ],
      primaryCta: 'Arrange a conversation',
      secondaryCta: 'Our services',
      imageAlt: 'Your advisor in the advisory office',
    },
    values: {
      title: 'What we stand for',
      items: {
        independence: {
          title: 'Independent',
          description: 'No ties to banks or corporations – only your benefit counts.',
        },
        transparency: {
          title: 'Transparent',
          description: 'Clear costs, plain language, recommendations you can follow.',
        },
        personal: {
          title: 'Personal',
          description: 'One contact person who truly knows you and your goals.',
        },
        digital: {
          title: 'Digital',
          description: 'Advice by video call or on site – whichever suits you.',
        },
      },
    },
    facts: {
      title: 'Vardium in numbers',
      items: {
        partners: 'Partners from banks and insurers',
        licence: 'Licensed under the trade regulation act',
        response: 'Reply to your enquiry',
      },
    },
    credentials: { title: 'Licences & qualifications' },
    cta: {
      title: 'Let us get to know each other',
      description: 'Talk to us without obligation – in person, by phone or by video.',
      button: 'Request a consultation',
    },
  },
  depotPage: {
    intro: {
      title: 'Open a depot',
      lead: 'Get your low-cost securities depot in just a few minutes – with vetted ETFs, sustainable portfolios and first-class funds.',
      primaryCta: 'Request a consultation',
      secondaryCta: 'Calculate a savings plan',
    },
    highlights: {
      items: {
        fees: { value: '€0', label: 'Depot fees' },
        savingsPlan: { value: 'from €25', label: 'Savings plan per month' },
        funds: { value: '100+', label: 'vetted ETFs and funds' },
      },
    },
    benefits: {
      title: 'Your benefits',
      items: {
        lowCost: {
          title: 'Low cost',
          description: 'No depot fee and low fund costs.',
        },
        flexible: {
          title: 'Save flexibly',
          description: 'Savings plans from €25 – adjust or pause at any time.',
        },
        curated: {
          title: 'Vetted selection',
          description: 'ETFs and funds chosen by clear quality criteria.',
        },
        sustainable: {
          title: 'Invest sustainably',
          description:
            'Portfolios focused on environment, social issues and good governance.',
        },
      },
    },
    options: {
      title: 'Which depot suits you?',
      popularBadge: 'Popular',
      cta: 'Request this depot',
      items: {
        basic: {
          title: 'Basic depot',
          description: 'The simple start for those who decide for themselves.',
          features: [
            'One-off investments and savings plans',
            'Access to vetted ETFs',
            'No minimum turnover',
          ],
        },
        savings: {
          title: 'Savings plan depot',
          description: 'Invest regularly and build wealth over the long term.',
          features: [
            'Savings plans from €25 per month',
            'Automatic reinvestment',
            'Change your rate at any time',
          ],
        },
        sustainable: {
          title: 'Sustainable depot',
          description: 'Invest with a clear conscience and a clear strategy.',
          features: [
            'ESG-screened funds and ETFs',
            'Personal investment strategy',
            'Regular check-up',
          ],
        },
      },
    },
    steps: {
      title: 'To your depot in 3 steps',
      items: {
        choose: {
          title: 'Choose your depot',
          description:
            'Together we clarify your goal, time horizon and the right strategy.',
        },
        verify: {
          title: 'Verify online',
          description:
            'Fill in your details and verify your identity by video from home.',
        },
        invest: {
          title: 'Invest and stay on track',
          description:
            'Start a one-off investment or a savings plan – we support you along the way.',
        },
      },
    },
    faq: {
      title: 'Frequently asked questions',
      items: {
        cost: {
          question: 'What does a depot cost?',
          answer:
            'There is no depot fee. Only fund-internal costs apply – we disclose all costs transparently up front.',
        },
        minimum: {
          question: 'How much do I need to start?',
          answer:
            'Savings plans start from €25 per month. One-off investments are possible with small amounts too.',
        },
        duration: {
          question: 'How long does opening take?',
          answer:
            'Your details take a few minutes to fill in, and the video identification takes about five minutes.',
        },
        safety: {
          question: 'Is my money safe?',
          answer:
            'Securities are special assets and are protected if the depot bank becomes insolvent. Price fluctuations and losses are still possible.',
        },
      },
    },
    riskNote:
      'Note: Investments involve risk, and losing the invested capital is possible. Past performance is not a reliable indicator of future results. This page is not investment advice.',
    cta: {
      title: 'Ready for your depot?',
      description: 'We will discuss your goal in a short, non-binding conversation.',
      button: 'Request a consultation',
    },
  },
  errorPage: {
    notFoundTitle: 'Page not found',
    notFoundDescription: 'The requested page does not exist or is still in progress.',
    failureTitle: 'Something went wrong',
    failureDescription: 'Please reload the page or try again later.',
    backToHome: 'Back to home',
  },
}
