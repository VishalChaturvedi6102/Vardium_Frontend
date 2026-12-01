// Deduction labels shared by the gross-net result blocks
const deductionResults = {
  wageTax: 'Lohnsteuer',
  solidaritySurcharge: 'Solidaritätszuschlag',
  churchTax: 'Kirchensteuer',
  pension: 'Rentenversicherung',
  unemployment: 'Arbeitslosenversicherung',
  health: 'Krankenversicherung',
  care: 'Pflegeversicherung',
  totalDeductions: 'Abzüge gesamt',
}

// Inputs shared by the gross-net and company pension calculators
// Shared by inheritance and gift tax, which use one form.
const acquisitionFields = {
  relationship: 'Verwandtschaftsverhältnis',
  assetValue: 'Wert des Erwerbs',
  debts: 'Schulden und Verbindlichkeiten',
  householdGoodsValue: 'Davon Hausrat und bewegliche Gegenstände',
  familyHomeValue: 'Davon selbst genutztes Familienheim',
  familyHomeAreaSqm: 'Wohnfläche des Familienheims (m²)',
  isFamilyHomeKept: 'Ich nutze das Familienheim mindestens zehn Jahre selbst',
  previousAcquisitions: 'Frühere Erwerbe von derselben Person (letzte 10 Jahre)',
  heirAge: 'Alter des Erben',
  spousePensionCapital: 'Kapitalwert von Versorgungsbezügen (z. B. Witwenrente)',
}

const acquisitionHints = {
  assetValue:
    'Immobilien mit dem Verkehrswert nach dem Bewertungsgesetz. Betriebsvermögen ist nicht berücksichtigt.',
  householdGoodsValue:
    'Steuerfrei bis 41.000 € (Steuerklasse I) bzw. 12.000 € (übrige Klassen).',
  previousAcquisitions:
    'Die Erwerbe werden zusammengerechnet; die darauf entfallende Steuer wird abgezogen.',
  heirAge: 'Kinder bis 27 Jahre erhalten einen zusätzlichen Versorgungsfreibetrag.',
  spousePensionCapital: 'Mindert den besonderen Versorgungsfreibetrag von 256.000 €.',
}

const acquisitionResults = {
  taxClass: 'Steuerklasse',
  allowance: 'Freibetrag',
  exemptAmount: 'Steuerfreie Vermögenswerte',
  taxableAmount: 'Steuerpflichtiger Erwerb',
  taxRate: 'Steuer in % des Erwerbs',
  amountAfterTax: 'Vermögen nach Steuer',
}

const employeeFields = {
  period: 'Abrechnungszeitraum',
  grossAmount: 'Bruttogehalt',
  taxYear: 'Steuerjahr',
  taxClass: 'Steuerklasse',
  federalState: 'Bundesland',
  hasChurchTax: 'Kirchensteuerpflichtig',
  age: 'Alter',
  childrenCount: 'Anzahl Kinder unter 25',
  childAllowanceCount: 'Kinderfreibeträge (Zähler)',
  healthInsuranceType: 'Krankenversicherung',
  privateMonthlyPremium: 'Privater Monatsbeitrag (Kranken- und Pflegeversicherung)',
  hasEmployerSubsidy: 'Arbeitgeberzuschuss zur privaten Krankenversicherung',
  healthAdditionalRatePercent: 'Zusatzbeitrag Krankenkasse',
  isPensionInsured: 'In der gesetzlichen Rentenversicherung pflichtversichert',
  isUnemploymentInsured: 'In der Arbeitslosenversicherung pflichtversichert',
  annualTaxAllowance: 'Freibetrag pro Jahr (Lohnsteuerkarte)',
  monthlyNonCashBenefit: 'Geldwerter Vorteil pro Monat (z. B. Firmenwagen)',
}

const employeeHints = {
  taxYear: 'Es gelten die Steuer- und Beitragswerte des gewählten Jahres.',
  federalState:
    'Bestimmt den Kirchensteuersatz (8 % in Baden-Württemberg und Bayern, sonst 9 %) und die Pflegeversicherung in Sachsen.',
  age: 'Ab 23 Jahren zahlen Kinderlose einen Zuschlag zur Pflegeversicherung.',
  childrenCount:
    'Für die Pflegeversicherung: Ab dem 2. Kind unter 25 sinkt Ihr Beitragssatz.',
  childAllowanceCount:
    'Wie auf der Lohnsteuerkarte (0,5 je Elternteil). Wirkt auf Solidaritätszuschlag und Kirchensteuer.',
  healthInsuranceType:
    'Freiwillig gesetzlich Versicherte werden wie Pflichtversicherte berechnet.',
  privateMonthlyPremium: 'Gesamtbeitrag laut Tarif, inklusive Pflegeversicherung.',
  hasEmployerSubsidy:
    'Der Zuschuss beträgt die Hälfte des Beitrags, höchstens den Arbeitgeberanteil der gesetzlichen Krankenversicherung.',
  healthAdditionalRatePercent:
    'Durchschnitt: 2,5 % (2025), 2,9 % (2026). Bei privat Versicherten bestimmt er die Obergrenze des Arbeitgeberzuschusses.',
  annualTaxAllowance:
    'Eingetragener Freibetrag, z. B. für Werbungskosten. Senkt die Lohnsteuer, nicht die Sozialabgaben.',
  monthlyNonCashBenefit: 'Wird versteuert und verbeitragt, aber nicht ausgezahlt.',
}

// Source-of-truth shape: every other locale must satisfy `Messages`.
export const de = {
  meta: {
    title: 'Vardium – Finanz- & Versicherungsmakler',
    description:
      'Vardium – unabhängiger Finanz- und Versicherungsmakler in Hamburg und bundesweit digital. Persönliche Beratung, faire Konditionen, über 100 Partner.',
  },
  language: { label: 'Sprache' },
  navigation: {
    'about-us': 'Über uns',
    services: 'Leistungen',
    calculators: 'Rechner',
    'depot-opening': 'Depot',
    contact: 'Kontakt',
    imprint: 'Impressum',
    'privacy-policy': 'Datenschutz',
    'cookie-settings': 'Cookie-Einstellungen',
    'initial-information': 'Erstinformation',
    disclaimer: 'Disclaimer',
  },
  layout: {
    skipToContent: 'Zum Inhalt springen',
    openMenu: 'Menü öffnen',
    closeMenu: 'Menü schließen',
    desktopNavigation: 'Hauptnavigation',
    mobileNavigation: 'Hauptnavigation mobil',
    appointment: 'Termin',
  },
  footer: {
    companyDescription:
      'Vardium ist Ihr unabhängiger Finanz- und Versicherungsmakler aus Hamburg: ehrliche Beratung, transparente Konditionen und Lösungen, die zu Ihrem Leben passen – persönlich vor Ort und bundesweit digital.',
    navigationTitle: 'Navigation',
    legalTitle: 'Rechtliches',
    rightsReserved: 'Alle Rechte vorbehalten.',
  },
  cookieBanner: {
    ariaLabel: 'Cookie-Hinweis',
    title: 'Ihre Privatsphäre ist uns wichtig',
    description:
      'Wir nutzen Cookies, um Ihnen die bestmögliche Erfahrung auf unserer Website zu bieten.',
    acceptAll: 'Alle akzeptieren',
    necessaryOnly: 'Nur notwendige',
  },
  hero: {
    imageAlt: 'Ihr Berater – Unabhängiger Finanz- und Versicherungsmakler',
    headlineFirstLine: 'Ihre Finanzen.',
    headlineSecondLine: 'Unabhängig beraten.',
    description:
      'Ganzheitliche Vermögensplanung, maßgeschneiderte Absicherung und transparente Konditionen – persönlich für Sie da in Hamburg & bundesweit digital.',
    primaryCta: 'Erstgespräch anfragen',
    secondaryCta: 'Zu den Rechnern',
  },
  services: {
    title: 'Unsere Kernleistungen',
    learnMore: 'Mehr erfahren',
    items: {
      insurance: {
        title: 'Versicherungen',
        tagline: 'Absicherung mit Augenmaß',
        description:
          'Optimale Absicherung von Gesundheit, Familie & Sachwerten – bedarfsgerecht ohne Überversicherung.',
        shortDescription: 'Absicherung ohne Überversicherung.',
      },
      'retirement-provision': {
        title: 'Altersvorsorge',
        tagline: 'Ruhestand planbar absichern',
        description:
          'Steueroptimierter Ruhestandsaufbau (bAV, Rürup, private Rente) mit planbarer Schließung der Rentenlücke.',
        shortDescription: 'Steuerbewusst fürs Alter vorsorgen.',
      },
      investments: {
        title: 'Geldanlage & Depots',
        tagline: 'Wissenschaftlicher Vermögensaufbau',
        description:
          'Wissenschaftlich fundierte ETF- & Fondsportfolios mit niedrigen Kosten und transparenten Renditen.',
        shortDescription: 'ETF- und Fondsportfolios mit niedrigen Kosten.',
      },
      'property-financing': {
        title: 'Baufinanzierung',
        tagline: 'Top-Zinskonditionen sichern',
        description:
          'Beste Zinsen aus einem tagesaktuellen Vergleich von mehr als 400 regionalen und überregionalen Darlehensgebern.',
        shortDescription: 'Beste Zinsen aus über 400 Darlehensgebern.',
      },
      'personal-loan': {
        title: 'Privatkredit',
        tagline: 'Flexible Finanzspielräume',
        description:
          'Attraktive Ratenkredite für Umschuldung, Modernisierung oder persönliche Wünsche zu verlässlichen Bestkonditionen.',
        shortDescription: 'Ratenkredite zu verlässlichen Konditionen.',
      },
    },
  },
  calculators: {
    title: 'Finanz- & Vergleichsrechner',
    startCalculator: 'Rechner starten',
    pagination: {
      label: 'Rechner-Seiten',
      previous: 'Vorherige Seite',
      next: 'Nächste Seite',
      page: 'Seite',
      of: 'von',
    },
    groups: {
      salaryAndTax: 'Gehalt & Steuern',
      retirement: 'Rente & Altersvorsorge',
      health: 'Krankenversicherung',
      financing: 'Finanzierung & Sparen',
      benefits: 'Sozialleistungen',
      otherTaxes: 'Weitere Steuern',
    },
    items: {
      'brutto-netto': {
        title: 'Brutto-Netto',
        description:
          'Ihr tatsächliches Nettogehalt nach Steuern und Sozialabgaben, für alle Steuerklassen.',
        shortDescription: 'Ihr Nettogehalt nach allen Abzügen.',
        category: 'Steuerjahr 2025 & 2026',
      },
      'gkv-vs-pkv': {
        title: 'GKV vs. PKV',
        description:
          'Gesetzlich oder privat? Vergleichen Sie Ihre Beiträge und finden Sie die bessere Wahl.',
        shortDescription: 'Gesetzlich oder privat im Vergleich.',
        category: 'Systemvergleich',
      },
      'gkv-vergleich': {
        title: 'GKV-Vergleich',
        description:
          'Zusatzbeiträge der Krankenkassen vergleichen und jedes Jahr bares Geld sparen.',
        shortDescription: 'Zusatzbeiträge vergleichen und sparen.',
        category: 'Kassenvergleich',
      },
      bav: {
        title: 'bAV (Betriebsrente)',
        description:
          'Betriebsrente mit Förderung und Arbeitgeberzuschuss: Ihre tatsächliche Nettobelastung.',
        shortDescription: 'Ihre Nettobelastung bei der Betriebsrente.',
        category: 'Förderungscheck',
      },
      'ruerup-steuervorteil': {
        title: 'Rürup-Vorteil',
        description:
          'Berechnen Sie, wie viel Steuern Sie mit einer Basisrente (Rürup) jedes Jahr sparen.',
        shortDescription: 'Steuerersparnis durch die Basisrente.',
        category: 'Steuern sparen',
      },
      fondssparplan: {
        title: 'Fondssparplan',
        description:
          'Simulieren Sie Ihren Vermögensaufbau mit Zinseszins über Ihre gewünschte Laufzeit.',
        shortDescription: 'Vermögensaufbau mit Zinseszins.',
        category: 'Zinseszins',
      },
      baufinanzierung: {
        title: 'Baufinanzierung',
        description:
          'Ermitteln Sie monatliche Rate, Zinsbindung und Restschuld Ihrer Baufinanzierung.',
        shortDescription: 'Rate, Zinsbindung und Restschuld.',
        category: 'Rate & Zinsen',
      },
      privatkredit: {
        title: 'Privatkredit',
        description:
          'Berechnen Sie Rate, Zinskosten und Gesamtrückzahlung Ihres Ratenkredits in Sekunden.',
        shortDescription: 'Rate und Gesamtkosten berechnen.',
        category: 'Ratenkredit',
      },
      rentenrechner: {
        title: 'Rentenrechner',
        description:
          'Ihre voraussichtliche gesetzliche Rente und die Rentenlücke zu Ihrem letzten Gehalt.',
        shortDescription: 'Rentenhöhe und Rentenlücke schätzen.',
        category: 'Prognose',
      },
      rentenpunkte: {
        title: 'Rentenpunkte',
        description:
          'Wie viele Rentenpunkte Ihr Einkommen bringt und was sie heute wert sind.',
        shortDescription: 'Entgeltpunkte und Rentenwert.',
        category: 'Rentenwert 2026',
      },
      'riester-rente': {
        title: 'Riester-Rente',
        description:
          'Zulagen, Mindesteigenbeitrag und Steuervorteil der Riester-Förderung auf einen Blick.',
        shortDescription: 'Zulagen und Steuervorteil.',
        category: 'Förderungscheck',
      },
      pendlerpauschale: {
        title: 'Pendlerpauschale',
        description:
          'Entfernungspauschale und geschätzte Steuerersparnis für Ihren Arbeitsweg.',
        shortDescription: 'Steuerersparnis für den Arbeitsweg.',
        category: 'Steuerjahr 2025 & 2026',
      },
      arbeitslosengeld: {
        title: 'Arbeitslosengeld I',
        description:
          'Höhe und Dauer Ihres Arbeitslosengeldes nach Steuerklasse, Kind und Versicherungszeit.',
        shortDescription: 'Höhe und Dauer schätzen.',
        category: 'Entgeltersatz',
      },
      kurzarbeitergeld: {
        title: 'Kurzarbeitergeld',
        description: 'Wie viel Kurzarbeitergeld Sie bei reduziertem Gehalt erhalten.',
        shortDescription: 'Ausgleich für ausgefallenen Lohn.',
        category: 'Entgeltersatz',
      },
      elterngeld: {
        title: 'Elterngeld',
        description:
          'Basiselterngeld und ElterngeldPlus mit Geschwisterbonus und Mehrlingszuschlag.',
        shortDescription: 'Basis- und ElterngeldPlus.',
        category: 'Familie',
      },
      witwenrente: {
        title: 'Witwenrente',
        description:
          'Große oder kleine Witwenrente nach Anrechnung Ihres eigenen Einkommens.',
        shortDescription: 'Rente nach Einkommensanrechnung.',
        category: 'Hinterbliebenenrente',
      },
      bafoeg: {
        title: 'BAföG',
        description:
          'Ihr monatlicher BAföG-Betrag nach Einkommen der Eltern, eigenem Einkommen und Vermögen.',
        shortDescription: 'BAföG-Anspruch berechnen.',
        category: 'Studienfinanzierung',
      },
      'bafoeg-rueckzahlung': {
        title: 'BAföG-Rückzahlung',
        description: 'Rate, Dauer und Erlass bei der Rückzahlung Ihres BAföG-Darlehens.',
        shortDescription: 'Rate und Dauer der Rückzahlung.',
        category: 'Rückzahlung',
      },
      grundsicherung: {
        title: 'Grundsicherung (Bürgergeld)',
        description:
          'Ihr voraussichtlicher Anspruch auf Grundsicherungsgeld, früher Bürgergeld, mit Miete, Einkommen und Vermögen.',
        shortDescription: 'Anspruch auf Grundsicherungsgeld.',
        category: 'Stand 2026',
      },
      schonvermoegen: {
        title: 'Schonvermögen',
        description:
          'Wie viel Vermögen beim Grundsicherungsgeld geschützt bleibt, nach Alter und Haushalt.',
        shortDescription: 'Geschütztes Vermögen nach Alter.',
        category: 'Stand 2026',
      },
      erbschaftsteuer: {
        title: 'Erbschaftsteuer',
        description:
          'Die Steuer auf Ihr Erbe nach Verwandtschaftsgrad, Freibeträgen und Steuerklasse.',
        shortDescription: 'Erbschaftsteuer berechnen.',
        category: 'Stand 2026',
      },
      schenkungsteuer: {
        title: 'Schenkungsteuer',
        description:
          'Die Steuer auf Schenkungen mit persönlichen Freibeträgen und der Zehn-Jahres-Regel.',
        shortDescription: 'Schenkungsteuer berechnen.',
        category: 'Stand 2026',
      },
      gewerbesteuer: {
        title: 'Gewerbesteuer',
        description:
          'Gewerbesteuer mit Freibetrag, Hinzurechnungen und Anrechnung auf die Einkommensteuer.',
        shortDescription: 'Gewerbesteuer berechnen.',
        category: 'Stand 2026',
      },
    },
  },
  advisor: {
    title: 'Ihr persönlicher Berater',
    role: 'Gründer & Zertifizierter Makler',
    region: 'Hamburg & bundesweit',
    biography:
      'Finanzberatung ist Vertrauenssache. Als ungebundener Makler stehe ich zu 100 % auf Ihrer Seite – nicht auf der von Banken oder Konzernen. Mein Anspruch ist es, komplexe Finanzthemen verständlich zu machen und Lösungen zu finden, die wirklich zu Ihren Lebenszielen passen.',
    quote:
      '„Echte Unabhängigkeit bedeutet, nur die Lösungen zu empfehlen, die ich auch meiner eigenen Familie ans Herz legen würde.“',
    credentials: [
      'Zugelassen nach § 34d & § 34f Abs. 1 GewO',
      'Freie Produktauswahl ohne Konzernbindung',
      'Transparente Dokumentation & Servicegarantie',
    ],
    learnMore: 'Mehr über mich erfahren',
  },
  process: {
    title: 'In 3 Schritten zu Ihren Zielen',
    items: {
      'first-contact': {
        title: 'Kontakt aufnehmen',
        description:
          'Kurzes unverbindliches Erstgespräch (telefonisch oder per Video), um Ihre Ausgangslage und Wünsche kennenzulernen.',
      },
      'analysis-and-advice': {
        title: 'Analyse & Beratung',
        description:
          'Transparente Überprüfung Ihres Bedarfs, Marktvergleich über 100+ Partner und Erstellung maßgeschneiderter Angebote.',
      },
      'implementation-and-support': {
        title: 'Umsetzung & Betreuung',
        description:
          'Reibungslose digitale Abwicklung und dauerhafte Begleitung bei allen Lebensveränderungen oder Schadensfällen.',
      },
    },
  },
  contact: {
    title: 'Erstgespräch anfragen',
    channels: {
      phone: 'Telefonischer Direktkontakt',
      email: 'E-Mail-Anfrage',
      office: 'Beratungsbüro',
    },
    topics: {
      insurance: 'Versicherungs-Check & Optimierung',
      'retirement-provision': 'Altersvorsorge & Rente (bAV, Rürup)',
      investments: 'Geldanlage & Depotstrategie',
      'property-financing': 'Baufinanzierung & Zinsvergleich',
      'personal-loan': 'Privatkredit & Umschuldung',
      other: 'Sonstiges Anliegen',
    },
    form: {
      fullName: 'Name (Vor- und Nachname) *',
      fullNamePlaceholder: 'z. B. Julia Schneider',
      email: 'E-Mail-Adresse *',
      emailPlaceholder: 'name@beispiel.de',
      phone: 'Telefonnummer (optional)',
      phonePlaceholder: '+49 170 1234567',
      consultationTopic: 'Ihr Beratungsthema *',
      consultationTopicPlaceholder: 'Bitte wählen Sie ein Anliegen',
      message: 'Ihre Nachricht / Wünsche',
      messagePlaceholder: 'Wie können wir Sie optimal unterstützen?',
      privacyConsent:
        'Ich stimme der Verarbeitung meiner Daten gemäß der Datenschutzerklärung zu. Die Einwilligung kann jederzeit widerrufen werden. *',
      submit: 'Nachricht absenden',
      submitting: 'Wird gesendet …',
    },
    validation: {
      fullName: 'Bitte geben Sie Ihren Vor- und Nachnamen an.',
      email: 'Bitte geben Sie eine gültige E-Mail-Adresse an.',
      phone: 'Bitte geben Sie eine gültige Telefonnummer an.',
      consultationTopic: 'Bitte wählen Sie ein Beratungsthema.',
      message: 'Bitte fassen Sie sich auf 1.000 Zeichen kurz.',
      privacyConsent: 'Bitte stimmen Sie der Datenschutzerklärung zu.',
    },
    success: {
      title: 'Vielen Dank für Ihre Anfrage!',
      description:
        'Wir werden uns schnellstmöglich persönlich bei Ihnen melden, um das Erstgespräch abzustimmen.',
    },
  },
  calculatorPages: {
    backToCalculators: 'Alle Rechner',
    inputsTitle: 'Ihre Angaben',
    resultsTitle: 'Ihr Ergebnis',
    incompleteInputs:
      'Füllen Sie die Angaben aus und klicken Sie auf „Berechnen“, um Ihr Ergebnis zu sehen.',
    calculate: 'Berechnen',
    editInputs: 'Angaben ändern',
    outdatedResult: 'Angaben geändert – bitte erneut berechnen.',
    disclaimer: 'Unverbindliche Berechnung, keine Beratung.',
    requestConsultation: 'Beratung anfragen',
    units: { years: 'Jahre', months: 'Monate', hours: 'Std./Woche', kilometers: 'km' },
    validation: {
      invalid: 'Bitte geben Sie eine gültige Zahl an.',
      range: 'Bitte geben Sie einen Wert zwischen {0} und {1} an.',
      wholeNumber: 'Bitte geben Sie eine ganze Zahl an.',
      halfStep: 'Bitte geben Sie eine Zahl in 0,5er-Schritten an (z. B. 0, 0,5, 1).',
      savingsRequired:
        'Bitte geben Sie ein Startkapital oder eine monatliche Sparrate an.',
      conversionTooHigh:
        'Die Entgeltumwandlung darf höchstens die Hälfte Ihres Bruttogehalts betragen.',
      equityTooHigh:
        'Das Eigenkapital deckt bereits den Kaufpreis inklusive Nebenkosten.',
      partTimeGrossOutOfRange:
        'Das Brutto in Teilzeit läge außerhalb von {0} bis {1} € pro Monat.',
      actualGrossTooHigh: 'Das Ist-Entgelt darf nicht höher sein als das Soll-Entgelt.',
      childrenUnder7TooHigh:
        'Kinder unter 7 Jahren können nicht mehr sein als Kinder unter 16 Jahren.',
    },
    fondssparplan: {
      fields: {
        initialCapital: 'Startkapital',
        monthlySavings: 'Monatliche Sparrate',
        termYears: 'Laufzeit',
        annualReturnPercent: 'Erwartete Rendite p. a.',
        annualFundCostsPercent: 'Fondskosten p. a. (TER)',
        hasTaxApplied: 'Steuern berücksichtigen (Aktienfonds)',
      },
      results: {
        finalCapital: 'Endkapital',
        totalDeposits: 'Einzahlungen',
        totalGains: 'Erträge',
        estimatedTax: 'Geschätzte Steuer',
        finalCapitalAfterTax: 'Endkapital nach Steuern',
      },
      taxNote:
        '25 % Abgeltungsteuer zzgl. Solidaritätszuschlag, 30 % Teilfreistellung, 1.000 € Sparer-Pauschbetrag, Verkauf am Laufzeitende.',
    },
    baufinanzierung: {
      fields: {
        purchasePrice: 'Kaufpreis',
        equity: 'Eigenkapital',
        closingCostPercent: 'Kaufnebenkosten',
        nominalRatePercent: 'Sollzins p. a.',
        initialRepaymentPercent: 'Anfängliche Tilgung p. a.',
        fixedRatePeriodYears: 'Zinsbindung',
      },
      results: {
        monthlyPayment: 'Monatliche Rate',
        loanAmount: 'Darlehensbetrag',
        interestPaid: 'Zinsen in der Zinsbindung',
        remainingDebt: 'Restschuld nach Zinsbindung',
        yearsToRepay: 'Volltilgung nach ca.',
      },
    },
    privatkredit: {
      fields: {
        loanAmount: 'Kreditbetrag',
        nominalRatePercent: 'Sollzins p. a.',
        termMonths: 'Laufzeit',
      },
      results: {
        monthlyPayment: 'Monatliche Rate',
        totalInterest: 'Zinskosten gesamt',
        totalRepayment: 'Gesamtrückzahlung',
        effectiveRate: 'Effektiver Jahreszins',
      },
    },
    rentenrechner: {
      fields: {
        currentPoints: 'Aktuelle Rentenpunkte',
        birthYear: 'Geburtsjahr',
        annualGross: 'Aktuelles Jahresbrutto',
        salaryGrowthPercent: 'Mögliche Gehaltssteigerung pro Jahr',
        inflationPercent: 'Inflationsrate pro Jahr',
        pensionAdjustmentPercent: 'Rentenanpassung pro Jahr',
      },
      hints: {
        currentPoints:
          'Steht in Ihrer Renteninformation oder Ihrem Online-Konto der Deutschen Rentenversicherung.',
        birthYear: 'Bestimmt die Regelaltersgrenze (67 Jahre ab Jahrgang 1964).',
        inflationPercent: 'Historischer Durchschnitt: etwa 2 %.',
        pensionAdjustmentPercent:
          'Durchschnittslohn und Beitragsbemessungsgrenze wachsen in dieser Rechnung ebenso schnell.',
      },
      results: {
        monthlyPensionToday: 'Voraussichtliche Rente (heutige Kaufkraft)',
        pensionGap: 'Rentenlücke (heutige Kaufkraft)',
        lastMonthlyGross: 'Letztes Monatsbrutto (heutige Kaufkraft)',
        monthlyPension: 'Voraussichtliche Rente (künftige Euro)',
        totalPoints: 'Rentenpunkte bei Rentenbeginn',
        retirementAge: 'Regelaltersgrenze',
      },
      note: 'Schätzung mit dem Rentenwert von 42,52 € (ab Juli 2026) und Ihren Annahmen. Brutto wird mit Brutto verglichen: Steuern und Krankenversicherung der Rentner sind nicht abgezogen.',
    },
    rentenpunkte: {
      fields: {
        annualGross: 'Jahresbrutto',
        years: 'Jahre mit diesem Einkommen',
      },
      results: {
        monthlyPension: 'Monatliche Rente aus diesen Punkten',
        totalPoints: 'Rentenpunkte gesamt',
        pointsPerYear: 'Rentenpunkte pro Jahr',
      },
      note: 'Ein Punkt entspricht einem Jahr mit Durchschnittsverdienst (2026: 51.944 €). Es zählt nur Einkommen bis zur Beitragsbemessungsgrenze von 101.400 €. Rentenwert: 42,52 € pro Punkt und Monat (ab 1. Juli 2026).',
    },
    'riester-rente': {
      fields: {
        annualGross: 'Beitragspflichtiges Bruttoeinkommen im Vorjahr',
        childrenBorn2007OrEarlier: 'Kinder, geboren bis 2007',
        childrenBorn2008OrLater: 'Kinder, geboren ab 2008',
      },
      hints: {
        annualGross: '4 % davon, abzüglich der Zulagen, sind Ihr Mindesteigenbeitrag.',
        childrenBorn2007OrEarlier: '185 € Zulage pro Kind mit Kindergeldanspruch.',
        childrenBorn2008OrLater: '300 € Zulage pro Kind mit Kindergeldanspruch.',
      },
      results: {
        ownContribution: 'Mindesteigenbeitrag pro Jahr',
        allowances: 'Zulagen pro Jahr',
        totalContribution: 'Gesamtbeitrag pro Jahr (inkl. Zulagen)',
        additionalTaxBenefit: 'Zusätzlicher Steuervorteil pro Jahr',
        netCost: 'Tatsächliche Kosten pro Jahr',
      },
      note: 'Regeln bis 2026 für eine Person; bestehende Verträge behalten sie auch nach der Reform ab 2027. Der Steuervorteil ist grob geschätzt (Einzelveranlagung, Pauschbeträge für Werbungskosten und Sonderausgaben).',
    },
    pendlerpauschale: {
      fields: {
        taxYear: 'Steuerjahr',
        oneWayKm: 'Entfernung Wohnung – Arbeitsstätte (einfache Strecke)',
        workingDays: 'Arbeitstage im Jahr',
        usesOwnCar: 'Fahrt mit dem eigenen Auto',
        otherWorkExpenses: 'Weitere Werbungskosten pro Jahr',
        annualGross: 'Bruttojahresgehalt',
        taxClass: 'Steuerklasse',
      },
      hints: {
        oneWayKm: 'Es zählen nur volle Kilometer der kürzesten Straßenverbindung.',
        usesOwnCar:
          'Mit öffentlichen Verkehrsmitteln oder als Mitfahrer ist die Pauschale auf 4.500 € im Jahr begrenzt.',
        otherWorkExpenses:
          'Alle Werbungskosten außer dem Arbeitsweg, z. B. Arbeitsmittel oder Fortbildung.',
        annualGross: 'Grundlage für die Schätzung der Steuerersparnis.',
      },
      results: {
        taxSaving: 'Geschätzte Steuerersparnis pro Jahr',
        allowance: 'Entfernungspauschale pro Jahr',
        dailyAllowance: 'Pauschale pro Arbeitstag',
        additionalDeduction: 'Zusätzlich absetzbar über dem Pauschbetrag',
      },
      note: 'Pauschale 2026: 0,38 € je Kilometer ab dem ersten Kilometer; 2025: 0,30 € bis 20 km, danach 0,38 €. Die Steuerersparnis ist die Lohnsteuer-Differenz für gesetzlich Versicherte ohne Kinder; sie entsteht nur, soweit alle Werbungskosten den Arbeitnehmer-Pauschbetrag von 1.230 € übersteigen.',
    },
    arbeitslosengeld: {
      fields: {
        monthlyGross: 'Durchschnittliches Bruttogehalt pro Monat',
        taxClass: 'Steuerklasse',
        hasChild: 'Kind im Haushalt (Kindergeldanspruch)',
        age: 'Alter',
        insuredMonths: 'Versicherungspflichtige Monate in den letzten 5 Jahren',
      },
      hints: {
        monthlyGross:
          'Durchschnitt der letzten 12 Monate vor der Arbeitslosigkeit, ohne Einmalzahlungen wie eine Abfindung.',
        taxClass:
          'Es zählt die Steuerklasse zu Beginn des Jahres, in dem der Anspruch entsteht.',
        hasChild: 'Mit Kind beträgt das Arbeitslosengeld 67 % statt 60 %.',
        insuredMonths:
          'Mindestens 12 Monate sind nötig. Ab 50 Jahren verlängert sich die Dauer bei 30, 36 und 48 Monaten.',
      },
      results: {
        monthlyAmount: 'Arbeitslosengeld pro Monat',
        dailyAmount: 'Arbeitslosengeld pro Tag',
        netPay: 'Pauschaliertes Nettoentgelt pro Monat',
        durationMonths: 'Anspruchsdauer',
        totalAmount: 'Gesamtanspruch (ca.)',
      },
      notEntitled:
        'Ohne mindestens 12 versicherungspflichtige Monate besteht in der Regel kein Anspruch auf Arbeitslosengeld.',
      note: 'Schätzung nach §§ 147–153 SGB III: Bemessungsentgelt bis 8.450 € pro Monat, abzüglich 20 % Pauschale, Lohnsteuer und Soli, davon 60 % (mit Kind 67 %); ein Monat zählt 30 Tage. Verbindlich entscheidet die Agentur für Arbeit; Sperrzeiten und Nebeneinkommen sind nicht berücksichtigt.',
    },
    kurzarbeitergeld: {
      fields: {
        targetGross: 'Soll-Entgelt (Brutto ohne Arbeitsausfall)',
        actualGross: 'Ist-Entgelt (tatsächliches Brutto)',
        taxClass: 'Steuerklasse',
        hasChild: 'Kind im Haushalt (Kindergeldanspruch)',
      },
      results: {
        monthlyAmount: 'Kurzarbeitergeld pro Monat',
        netDifference: 'Nettoentgeltdifferenz',
        targetNetPay: 'Pauschaliertes Netto (Soll)',
        actualNetPay: 'Pauschaliertes Netto (Ist)',
      },
      note: 'Kurzarbeitergeld beträgt 60 % (mit Kind 67 %) der Nettoentgeltdifferenz (§§ 105, 106 SGB III). Soll- und Ist-Entgelt werden auf volle 20 € aufgerundet. Einmalzahlungen, Mehrarbeit und Nebeneinkommen sind nicht berücksichtigt. Bezugsdauer: bis zu 12 Monate, bei laufender Kurzarbeit bis Ende 2026 bis zu 24 Monate.',
    },
    elterngeld: {
      fields: {
        monthlyGross: 'Durchschnittliches Bruttogehalt pro Monat vor der Geburt',
        taxClass: 'Steuerklasse',
        hasChurchTax: 'Kirchensteuerpflichtig',
        siblingsUnder3: 'Geschwister unter 3 Jahren im Haushalt',
        siblingsUnder6: 'Geschwister unter 6 Jahren im Haushalt',
        additionalBornChildren: 'Weitere Kinder bei einer Mehrlingsgeburt',
      },
      hints: {
        monthlyGross:
          'Durchschnitt der 12 Monate vor der Geburt (bzw. vor dem Mutterschutz).',
        siblingsUnder6: 'Einschließlich der Geschwister unter 3 Jahren.',
        additionalBornChildren: 'Bei Zwillingen: 1.',
      },
      results: {
        monthlyAmount: 'Basiselterngeld pro Monat',
        plusAmount: 'ElterngeldPlus pro Monat',
        netIncome: 'Nettoeinkommen nach Elterngeld-Regeln',
        replacementRate: 'Ersatzrate',
        siblingBonus: 'Geschwisterbonus (enthalten)',
        multipleBirthSurcharge: 'Mehrlingszuschlag (enthalten)',
      },
      note: 'Für Geburten 2026: Mindestbetrag 300 €, Höchstbetrag 1.800 € (eine Erhöhung ist geplant, aber noch nicht in Kraft). Das Nettoeinkommen wird pauschal ermittelt (Lohnsteuer, Soli, 8 % Kirchensteuer, 21 % Sozialabgaben). Kein Anspruch bei mehr als 175.000 € zu versteuerndem Einkommen (Paare gemeinsam). Einkommen nach der Geburt ist nicht berücksichtigt.',
    },
    witwenrente: {
      fields: {
        deceasedMonthlyPension: 'Monatliche Rente des Verstorbenen (brutto)',
        pensionType: 'Art der Witwenrente',
        isOldLaw: 'Altes Recht (Ehe vor 2002, ein Partner vor dem 2.1.1962 geboren)',
        ownNetIncome: 'Eigenes Nettoeinkommen pro Monat',
        orphanChildren: 'Kinder mit Anspruch auf Waisenrente',
      },
      hints: {
        deceasedMonthlyPension:
          'Rente, die der Verstorbene bezog oder bezogen hätte. Abschläge, Zuschläge und Zurechnungszeiten können abweichen.',
        pensionType:
          'Große Witwenrente: ab 47 Jahren, mit Kind unter 18 oder bei Erwerbsminderung.',
        ownNetIncome:
          'Arbeitseinkommen, eigene Renten und Kapitalerträge, jeweils netto.',
      },
      results: {
        monthlyPension: 'Witwenrente pro Monat (ab dem 4. Monat)',
        firstThreeMonthsPension: 'In den ersten 3 Monaten (Sterbevierteljahr)',
        grossPension: 'Rente vor Einkommensanrechnung',
        offsetAmount: 'Angerechnetes Einkommen',
        incomeAllowance: 'Freibetrag auf eigenes Einkommen',
      },
      note: 'Große Witwenrente 55 % (60 % nach altem Recht), kleine Witwenrente 25 % für höchstens 24 Monate (§§ 46, 67 SGB VI). Eigenes Einkommen über 26,4 Rentenwerten wird zu 40 % angerechnet (§ 97 SGB VI). Rentensplitting und die Mindestehedauer von einem Jahr sind nicht geprüft.',
    },
    bafoeg: {
      fields: {
        studentAge: 'Alter',
        livesWithParents: 'Wohnen bei den Eltern',
        insurance: 'Krankenversicherung',
        childrenUnder14: 'Eigene Kinder unter 14 Jahren',
        parentsMarried: 'Eltern verheiratet und zusammenlebend',
        parentsAnnualIncome: 'Summe der Einkünfte der Eltern (pro Jahr)',
        otherChildrenOfParents: 'Weitere Kinder der Eltern ohne eigene Förderung',
        ownMonthlyGross: 'Eigener Bruttoverdienst pro Monat',
        assets: 'Eigenes Vermögen',
      },
      hints: {
        insurance:
          'Familienversichert: kein Zuschlag. Studierende in der gesetzlichen Kasse: 137 €. Freiwillig versichert, z. B. über 29 Jahre: 233 €.',
        parentsAnnualIncome:
          'Steht im Steuerbescheid der Eltern („Summe der Einkünfte“). Maßgeblich ist das vorletzte Kalenderjahr vor dem Bewilligungszeitraum.',
        otherChildrenOfParents:
          'Geschwister, die selbst nicht nach BAföG gefördert werden.',
        ownMonthlyGross:
          'Bis 603 € brutto pro Monat (Minijob) bleibt das BAföG unverändert.',
        assets:
          'Freibetrag: 15.000 €, ab 30 Jahren 45.000 €. Das Vermögen der Eltern spielt keine Rolle.',
      },
      results: {
        monthlyAmount: 'BAföG pro Monat',
        grant: 'Davon Zuschuss',
        loan: 'Davon Darlehen (zinsfrei)',
        need: 'Bedarf',
        parentsOffset: 'Anrechnung Einkommen der Eltern',
        ownIncomeOffset: 'Anrechnung eigenes Einkommen',
        assetsOffset: 'Anrechnung Vermögen',
        childcareSupplement: 'Kinderbetreuungszuschlag (enthalten)',
      },
      note: 'Für Studierende an Hochschulen mit den Bedarfssätzen 2026 (Höchstsatz 992 €). Die geplante Erhöhung der Wohnkostenpauschale auf 440 € ist noch nicht in Kraft. Einkommen der Eltern und Steuern werden geschätzt; das Amt für Ausbildungsförderung entscheidet verbindlich.',
    },
    'bafoeg-rueckzahlung': {
      fields: {
        loanAmount: 'Erhaltenes BAföG-Darlehen',
        monthlyInstalment: 'Monatliche Rate',
        studyEndYear: 'Ende der Förderungshöchstdauer (Jahr)',
        earlyRepaymentAmount: 'Schuld, die Sie vorzeitig ablösen möchten',
      },
      hints: {
        loanAmount: 'An Hochschulen ist die Hälfte der BAföG-Förderung ein Darlehen.',
        monthlyInstalment: 'Mindestens 130 €. Höhere Raten verkürzen die Rückzahlung.',
        studyEndYear: 'Die Rückzahlung beginnt fünf Jahre danach.',
        earlyRepaymentAmount:
          'Optional. Teilzahlungen ab 500 € oder die ganze Schuld erhalten einen Nachlass, der mit dem Betrag steigt.',
      },
      results: {
        repayableAmount: 'Rückzuzahlender Betrag',
        instalments: 'Anzahl der Raten',
        lastInstalment: 'Letzte Rate',
        waivedAmount: 'Erlassener Betrag',
        repaymentPeriod: 'Rückzahlung von bis',
        earlyPaymentAmount: 'Zu zahlen bei vorzeitiger Ablösung',
        earlySaving: 'Nachlass bei vorzeitiger Ablösung',
      },
      note: 'Das Darlehen ist zinsfrei. Zurückzuzahlen sind höchstens 10.010 € (77 Raten à 130 €); die darüber hinausgehende Schuld wird erlassen (§ 18 BAföG). Der Nachlass bei vorzeitiger Ablösung folgt der Tabelle der Darlehensverordnung; das Bundesverwaltungsamt nennt den verbindlichen Betrag in seinem Angebot. Ermäßigte Raten bei geringem Einkommen sind nicht berücksichtigt.',
    },
    grundsicherung: {
      fields: {
        householdType: 'Haushalt',
        age: 'Alter',
        partnerAge: 'Alter des Partners',
        childrenUnder6: 'Kinder von 0 bis 5 Jahren',
        children6to13: 'Kinder von 6 bis 13 Jahren',
        children14to17: 'Kinder von 14 bis 17 Jahren',
        childrenUnder7: 'Davon Kinder unter 7 Jahren',
        childrenUnder16: 'Davon Kinder unter 16 Jahren',
        isPregnant: 'Schwanger (nach der 12. Woche)',
        housingCosts: 'Miete inklusive Heizkosten',
        monthlyGrossEarnings: 'Brutto-Erwerbseinkommen pro Monat',
        monthlyNetEarnings: 'Netto-Erwerbseinkommen pro Monat',
        otherIncome: 'Sonstiges Einkommen (z. B. Kindergeld, Unterhalt, Rente)',
        assets: 'Vermögen',
      },
      hints: {
        childrenUnder7: 'Nur für Alleinerziehende: bestimmt den Mehrbedarf.',
        childrenUnder16: 'Nur für Alleinerziehende: bestimmt den Mehrbedarf.',
        housingCosts:
          'Es zählen nur angemessene Kosten. Im ersten Jahr werden sie auf das 1,5-Fache der örtlichen Grenze begrenzt.',
        monthlyGrossEarnings: 'Bestimmt den Freibetrag auf Ihr Erwerbseinkommen.',
        assets: 'Wohnung, angemessenes Auto und Hausrat zählen nicht mit.',
      },
      results: {
        monthlyBenefit: 'Grundsicherungsgeld pro Monat',
        totalNeed: 'Gesamtbedarf',
        regelbedarf: 'Regelbedarf',
        additionalNeeds: 'Mehrbedarfe',
        housingCosts: 'Kosten der Unterkunft',
        countedIncome: 'Angerechnetes Einkommen',
      },
      assetsTooHigh:
        'Ihr Vermögen liegt über dem Schonvermögen. Es muss zuerst eingesetzt werden, bevor Grundsicherungsgeld gezahlt wird.',
      note: 'Schätzung nach den Regeln seit dem 1. Juli 2026 mit den Regelbedarfen 2026; die Sätze für 2027 sind noch nicht festgelegt. Die Miete wird wie eingegeben angesetzt (örtliche Grenzen sind nicht geprüft). Nicht enthalten: Warmwasser-Mehrbedarf, Bildung und Teilhabe, Sanktionen, Wohngeld und Kinderzuschlag.',
    },
    schonvermoegen: {
      fields: {
        age: 'Alter',
        hasPartner: 'Partner im Haushalt',
        partnerAge: 'Alter des Partners',
        childrenCount: 'Kinder im Haushalt',
        assets: 'Ihr Vermögen',
      },
      results: {
        totalAllowance: 'Geschütztes Vermögen gesamt',
        applicantAllowance: 'Freibetrag für Sie',
        partnerAllowance: 'Freibetrag für den Partner',
        childrenAllowance: 'Freibetrag für die Kinder',
        excessAssets: 'Einzusetzendes Vermögen',
        freeAmount: 'Noch geschützter Spielraum',
      },
      note: 'Freibetrag je Person nach Alter: bis 29 Jahre 5.000 €, ab 30 Jahren 10.000 €, ab 40 Jahren 12.500 €, ab 50 Jahren 20.000 € (§ 12 SGB II). Für Kinder wird der niedrigste Betrag angesetzt (Annahme). Zusätzlich geschützt sind u. a. ein angemessenes Auto und eine angemessene selbst genutzte Immobilie.',
    },
    erbschaftsteuer: {
      fields: acquisitionFields,
      hints: {
        ...acquisitionHints,
        debts:
          'Nachlassschulden, Pflichtteile und Vermächtnisse. Die Bestattungskosten sind mit 15.000 € pauschal berücksichtigt.',
        familyHomeValue:
          'Steuerfrei für Ehegatten und, bis 200 m² Wohnfläche, für Kinder – wenn das Familienheim zehn Jahre selbst genutzt wird.',
      },
      results: { ...acquisitionResults, tax: 'Erbschaftsteuer' },
      note: 'Schätzung nach dem ErbStG für Privatvermögen. Eltern und Großeltern gehören beim Erbe zur Steuerklasse I. Nicht enthalten: Betriebsvermögen und Betriebsanteile (die Verschonung wird verfassungsrechtlich überprüft), Auslandsvermögen, Pflege- und Unterhaltsfreibeträge, Zugewinnausgleich. Immobilien geben Sie mit dem Verkehrswert an. Das Finanzamt entscheidet verbindlich.',
    },
    schenkungsteuer: {
      fields: acquisitionFields,
      hints: {
        ...acquisitionHints,
        debts: 'Schulden, die mit dem Geschenk übernommen werden (z. B. Grundschuld).',
        familyHomeValue:
          'Steuerfrei bei einer Zuwendung zwischen Ehegatten, wenn dort eine Wohnung zu eigenen Wohnzwecken genutzt wird.',
      },
      results: { ...acquisitionResults, tax: 'Schenkungsteuer' },
      note: 'Schätzung nach dem ErbStG für Privatvermögen. Bei Schenkungen zählen Eltern und Großeltern zur Steuerklasse II. Die Freibeträge erneuern sich alle zehn Jahre. Nicht enthalten: Betriebsvermögen, Auslandsvermögen, Schenkungen unter Auflagen und Zweckzuwendungen. Immobilien geben Sie mit dem Verkehrswert an. Das Finanzamt entscheidet verbindlich.',
    },
    gewerbesteuer: {
      fields: {
        profit: 'Gewinn aus dem Gewerbebetrieb pro Jahr',
        debtInterest: 'Zinsen für Schulden pro Jahr',
        movableRents: 'Miet- und Pachtzinsen für bewegliche Wirtschaftsgüter',
        immovableRents: 'Miet- und Pachtzinsen für Immobilien',
        licenseFees: 'Lizenzgebühren und Rechteüberlassung',
        reductions: 'Kürzungen des Gewerbeertrags',
        assessmentRate: 'Hebesatz der Gemeinde',
        taxableIncome: 'Zu versteuerndes Einkommen',
        otherIncome: 'Weitere positive Einkünfte (ohne Gewerbebetrieb)',
        isJointAssessment: 'Zusammenveranlagung',
      },
      hints: {
        profit: 'Gewinn nach Einkommensteuerrecht, vor Gewerbesteuer.',
        debtInterest:
          'Zinsen, Mieten und Lizenzen werden gewichtet addiert; ein Viertel der Summe über 200.000 € erhöht den Gewerbeertrag.',
        reductions: 'Z. B. Kürzung um die Grundsteuer auf Betriebsgrundstücke.',
        assessmentRate:
          'Steht im Bescheid Ihrer Gemeinde. Mindestens 200 %, ab 2027 ist ein Mindesthebesatz von 280 % vorgesehen.',
        taxableIncome: 'Wird für die Anrechnung auf die Einkommensteuer gebraucht.',
        otherIncome:
          'Bestimmt, welcher Teil der Einkommensteuer auf den Gewerbebetrieb entfällt.',
      },
      results: {
        tradeTax: 'Gewerbesteuer',
        incomeTaxCredit: 'Anrechnung auf die Einkommensteuer',
        netBurden: 'Verbleibende Belastung',
        tradeIncome: 'Gewerbeertrag',
        addBack: 'Hinzurechnungen',
        measureAmount: 'Steuermessbetrag',
        tradeTaxRate: 'Gewerbesteuer in % des Gewinns',
      },
      note: 'Für Einzelunternehmen und Personengesellschaften (Freibetrag 24.500 €, Messzahl 3,5 %). Die Anrechnung nach § 35 EStG ist auf die tatsächliche Gewerbesteuer und den auf den Gewerbebetrieb entfallenden Teil der Einkommensteuer begrenzt; Solidaritätszuschlag und Kirchensteuer sind nicht berücksichtigt. Nicht enthalten: Kapitalgesellschaften, Freiberufler (nicht gewerbesteuerpflichtig), Verlustvorträge und weitere Kürzungen.',
    },
    options: {
      taxClass: {
        '1': 'Steuerklasse I',
        '2': 'Steuerklasse II',
        '3': 'Steuerklasse III',
        '4': 'Steuerklasse IV',
        '5': 'Steuerklasse V',
        '6': 'Steuerklasse VI',
      },
      churchTax: {
        none: 'Keine Kirchensteuer',
        '8': '8 % (Bayern, Baden-Württemberg)',
        '9': '9 % (übrige Bundesländer)',
      },
      assessment: { single: 'Einzelveranlagung', joint: 'Zusammenveranlagung' },
      employmentStatus: { employee: 'Angestellt', selfEmployed: 'Selbstständig' },
      period: { month: 'Monat', year: 'Jahr' },
      bafoegInsurance: {
        family: 'Familienversichert',
        student: 'Gesetzlich versichert (Studierende)',
        voluntary: 'Freiwillig gesetzlich versichert',
        private: 'Privat versichert',
      },
      householdType: {
        single: 'Alleinstehend',
        singleParent: 'Alleinerziehend',
        couple: 'Paar',
      },
      inheritanceRelationship: {
        spouse: 'Ehegatte / eingetragener Lebenspartner',
        child: 'Kind oder Stiefkind',
        grandchild: 'Enkel (Eltern leben)',
        grandchildOfDeceasedChild: 'Enkel (Elternteil verstorben)',
        parent: 'Eltern / Großeltern',
        sibling: 'Geschwister',
        nieceNephew: 'Nichte / Neffe',
        inLaw: 'Schwiegerkind, Schwiegereltern, Stiefeltern',
        divorcedSpouse: 'Geschiedener Ehegatte',
        other: 'Sonstige Personen (z. B. Freunde)',
      },
      survivorPensionType: {
        large: 'Große Witwenrente',
        small: 'Kleine Witwenrente',
      },
      taxYear: { '2026': '2026', '2025': '2025' },
      carType: {
        combustion: 'Verbrenner',
        hybrid: 'Plug-in-Hybrid (erfüllt die Voraussetzungen)',
        electric: 'Elektroauto oder Brennstoffzelle',
      },
      healthInsuranceType: {
        statutory: 'Gesetzlich pflichtversichert',
        voluntary: 'Gesetzlich freiwillig versichert',
        private: 'Privat versichert',
      },
      federalState: {
        badenWuerttemberg: 'Baden-Württemberg',
        bayern: 'Bayern',
        berlin: 'Berlin',
        brandenburg: 'Brandenburg',
        bremen: 'Bremen',
        hamburg: 'Hamburg',
        hessen: 'Hessen',
        mecklenburgVorpommern: 'Mecklenburg-Vorpommern',
        niedersachsen: 'Niedersachsen',
        nordrheinWestfalen: 'Nordrhein-Westfalen',
        rheinlandPfalz: 'Rheinland-Pfalz',
        saarland: 'Saarland',
        sachsen: 'Sachsen',
        sachsenAnhalt: 'Sachsen-Anhalt',
        schleswigHolstein: 'Schleswig-Holstein',
        thueringen: 'Thüringen',
      },
    },
    'brutto-netto': {
      fields: employeeFields,
      hints: employeeHints,
      results: {
        monthlyNet: 'Nettogehalt pro Monat',
        annualNet: 'Nettogehalt pro Jahr',
        monthlyGross: 'Brutto pro Monat',
        ...deductionResults,
      },
      note: 'Für Arbeitnehmer mit laufendem Monatslohn ab 2.000 € (ohne Einmalzahlungen und Midijob). Freibetrag und geldwerter Vorteil sind berücksichtigt. Berechnung nach dem Programmablaufplan des BMF für das gewählte Steuerjahr (2025 oder 2026).',
      modes: {
        label: 'Berechnungsart',
        items: {
          'brutto-netto': 'Brutto → Netto',
          'netto-brutto': 'Netto → Brutto',
          arbeitgeberkosten: 'Arbeitgeberkosten',
          teilzeit: 'Teilzeit',
          firmenwagen: 'Firmenwagen',
        },
      },
      netToGross: {
        fields: { ...employeeFields, netAmount: 'Gewünschtes Nettogehalt' },
        hints: employeeHints,
        results: {
          monthlyGross: 'Benötigtes Bruttogehalt pro Monat',
          annualGross: 'Benötigtes Bruttogehalt pro Jahr',
          monthlyNet: 'Nettogehalt pro Monat',
          ...deductionResults,
        },
        note: 'Gesucht ist das niedrigste Brutto, das Ihr Wunschnetto ergibt (Brutto von 2.000 € bis 50.000 € pro Monat). Alle weiteren Angaben wie beim Brutto-Netto-Rechner.',
        notReachable:
          'Dieses Nettogehalt ist mit einem Monatsbrutto von 2.000 € bis 50.000 € nicht erreichbar. Bitte passen Sie den Wert oder Ihre Angaben an.',
      },
      employerCost: {
        fields: employeeFields,
        hints: employeeHints,
        results: {
          totalEmployerCost: 'Arbeitgeberkosten pro Monat',
          annualEmployerCost: 'Arbeitgeberkosten pro Jahr',
          monthlyGross: 'Brutto pro Monat',
          totalSocialSecurity: 'Arbeitgeberanteil Sozialversicherung',
          pension: 'Rentenversicherung (Arbeitgeber)',
          unemployment: 'Arbeitslosenversicherung (Arbeitgeber)',
          health: 'Krankenversicherung (Arbeitgeber)',
          care: 'Pflegeversicherung (Arbeitgeber)',
          monthlyNet: 'Nettogehalt des Arbeitnehmers',
        },
        note: 'Arbeitgeberkosten = Brutto plus Arbeitgeberanteile zur Sozialversicherung. Umlagen (U1, U2, U3), Insolvenzgeldumlage und Unfallversicherung sind nicht enthalten.',
      },
      partTime: {
        fields: {
          ...employeeFields,
          grossAmount: 'Bruttogehalt bei aktueller Arbeitszeit',
          currentWeeklyHours: 'Wochenarbeitszeit aktuell',
          newWeeklyHours: 'Wochenarbeitszeit neu',
        },
        hints: {
          ...employeeHints,
          newWeeklyHours:
            'Das Brutto ändert sich anteilig zur Arbeitszeit. Auch mehr Stunden als bisher sind möglich.',
        },
        results: {
          netDifference: 'Änderung des Nettogehalts pro Monat',
          currentNet: 'Nettogehalt aktuell',
          changedNet: 'Nettogehalt neu',
          changedGross: 'Bruttogehalt neu',
          grossDifference: 'Änderung des Bruttogehalts',
        },
        note: 'Annahme: Das Brutto ändert sich anteilig zur Wochenarbeitszeit, alle anderen Angaben bleiben gleich.',
      },
      companyCar: {
        fields: {
          listPrice: 'Bruttolistenpreis (Neupreis inkl. MwSt.)',
          carType: 'Antriebsart',
          oneWayCommuteKm: 'Entfernung Wohnung – Arbeitsstätte (einfache Strecke)',
          monthlyOwnContribution: 'Eigenanteil pro Monat',
        },
        hints: {
          listPrice: 'Der Preis wird auf volle 100 € abgerundet.',
          carType:
            'Plug-in-Hybrid nur, wenn mindestens 80 km elektrisch oder höchstens 50 g CO₂/km. Sonst „Verbrenner“ wählen.',
          monthlyOwnContribution:
            'Eigene Zahlungen für die Nutzung mindern den geldwerten Vorteil.',
        },
        results: {
          monthlyBenefit: 'Geldwerter Vorteil pro Monat',
          annualBenefit: 'Geldwerter Vorteil pro Jahr',
          privateUseBenefit: 'Davon private Nutzung',
          commuteBenefit: 'Davon Weg zur Arbeit',
        },
        note: '1-%-Methode für Fahrzeuge, die nach dem 30. Juni 2025 angeschafft wurden (Elektroautos bis 100.000 € mit 0,25 %). Tragen Sie den Betrag im Brutto-Netto-Rechner als geldwerten Vorteil ein.',
      },
    },
    bav: {
      fields: {
        ...employeeFields,
        monthlyConversion: 'Entgeltumwandlung pro Monat',
        employerSubsidyPercent: 'Arbeitgeberzuschuss',
      },
      hints: employeeHints,
      results: {
        netCost: 'Ihre Netto-Belastung pro Monat',
        totalContribution: 'Monatlicher Beitrag in die bAV',
        employerSubsidy: 'Arbeitgeberzuschuss',
        savings: 'Ersparnis durch Steuern und Sozialabgaben',
        netWithoutConversion: 'Netto ohne bAV',
        netWithConversion: 'Netto mit bAV',
      },
      note: 'Steuerfrei bis 8 %, sozialabgabenfrei bis 4 % der Beitragsbemessungsgrenze (§ 3 Nr. 63 EStG). Die nachgelagerte Besteuerung der späteren Rente ist nicht berücksichtigt.',
    },
    'ruerup-steuervorteil': {
      fields: {
        taxableIncome: 'Zu versteuerndes Einkommen (ohne Rürup)',
        assessment: 'Veranlagung',
        annualContribution: 'Rürup-Beitrag pro Jahr',
        existingPensionContributions: 'Bereits gezahlte Rentenbeiträge pro Jahr',
        churchTax: 'Kirchensteuer',
      },
      results: {
        taxSavings: 'Steuerersparnis pro Jahr',
        deductibleAmount: 'Absetzbarer Betrag',
        netCost: 'Tatsächliche Kosten pro Jahr',
        savingsRate: 'Ersparnis in Prozent des Beitrags',
      },
      note: 'Beiträge sind 2026 zu 100 % absetzbar, bis 30.826 € (Einzelveranlagung) bzw. 61.652 € (Zusammenveranlagung), inklusive Beiträgen zur gesetzlichen Rentenversicherung.',
    },
    'gkv-vs-pkv': {
      fields: {
        monthlyIncome: 'Einkommen pro Monat',
        employmentStatus: 'Beschäftigung',
        healthAdditionalRatePercent: 'Zusatzbeitrag Krankenkasse',
        childrenCount: 'Anzahl Kinder',
        privateMonthlyPremium: 'Ihr PKV-Angebot pro Monat (Kranken- und Pflege)',
      },
      results: {
        statutoryOwnShare: 'GKV: Ihr Beitrag pro Monat',
        privateOwnShare: 'PKV: Ihr Beitrag pro Monat',
        monthlyDifference: 'Unterschied pro Monat (GKV minus PKV)',
        annualDifference: 'Unterschied pro Jahr',
      },
      note: 'Der GKV-Beitrag ist exakt berechnet. Die PKV-Seite beruht auf Ihrem Angebot und ist eine Schätzung: Beiträge steigen im Alter. Bei Selbstständigen sind Mindestbeiträge nicht berücksichtigt.',
      notEligibleNote:
        'Als Angestellte/r können Sie erst oberhalb der Versicherungspflichtgrenze von 77.400 € pro Jahr in die PKV wechseln.',
    },
    'gkv-vergleich': {
      fields: {
        monthlyIncome: 'Einkommen pro Monat',
        employmentStatus: 'Beschäftigung',
        currentRatePercent: 'Zusatzbeitrag Ihrer jetzigen Kasse',
        newRatePercent: 'Zusatzbeitrag der neuen Kasse',
      },
      results: {
        annualSavings: 'Ersparnis pro Jahr',
        monthlySavings: 'Ersparnis pro Monat',
      },
      table: {
        title: 'Bundesweit geöffnete Krankenkassen im Vergleich',
        fundColumn: 'Krankenkasse',
        rateColumn: 'Zusatzbeitrag',
        savingsColumn: 'Ersparnis pro Jahr',
        asOf: 'Quelle: GKV-Spitzenverband. Stand:',
      },
      note: 'Arbeitnehmer zahlen die Hälfte des Zusatzbeitrags, Selbstständige den vollen Betrag. Ein Wechsel ist in der Regel nach 12 Monaten möglich, bei einer Beitragserhöhung gilt ein Sonderkündigungsrecht. Die Kassen ändern ihre Beiträge im Laufe des Jahres.',
    },
  },
  aboutPage: {
    intro: {
      title: 'Über uns',
      lead: 'Vardium ist Ihr unabhängiger Finanz- und Versicherungsmakler aus Hamburg.',
      paragraphs: [
        'Wir glauben, dass gute Finanzberatung mit Zuhören beginnt. Deshalb nehmen wir uns Zeit, Ihre Situation zu verstehen – bevor wir ein einziges Produkt empfehlen.',
        'Als ungebundener Makler vergleichen wir über 100 Partner und empfehlen nur, was wirklich zu Ihren Zielen passt – persönlich in Hamburg oder bequem digital, bundesweit.',
      ],
      primaryCta: 'Gespräch vereinbaren',
      secondaryCta: 'Unsere Leistungen',
      imageAlt: 'Ihr Berater im Beratungsbüro',
    },
    values: {
      title: 'Wofür wir stehen',
      items: {
        independence: {
          title: 'Unabhängig',
          description: 'Keine Bindung an Banken oder Konzerne – nur Ihr Vorteil zählt.',
        },
        transparency: {
          title: 'Transparent',
          description:
            'Klare Kosten, verständliche Sprache, nachvollziehbare Empfehlungen.',
        },
        personal: {
          title: 'Persönlich',
          description:
            'Ein fester Ansprechpartner, der Sie und Ihre Ziele wirklich kennt.',
        },
        digital: {
          title: 'Digital',
          description: 'Beratung per Video-Call oder vor Ort – so, wie es Ihnen passt.',
        },
      },
    },
    facts: {
      title: 'Vardium in Zahlen',
      items: {
        partners: 'Partner aus Banken und Versicherungen',
        licence: 'Zugelassen nach Gewerbeordnung',
        response: 'Antwort auf Ihre Anfrage',
      },
    },
    credentials: { title: 'Zulassungen & Qualifikationen' },
    cta: {
      title: 'Lernen wir uns kennen',
      description:
        'Sprechen Sie unverbindlich mit uns – persönlich, per Telefon oder Video.',
      button: 'Erstgespräch anfragen',
    },
  },
  depotPage: {
    intro: {
      title: 'Depot eröffnen',
      lead: 'In wenigen Minuten zu Ihrem kostengünstigen Wertpapierdepot – mit geprüften ETFs, nachhaltigen Portfolios und erstklassigen Fonds.',
      primaryCta: 'Beratung anfragen',
      secondaryCta: 'Sparplan berechnen',
    },
    highlights: {
      items: {
        fees: { value: '0 €', label: 'Depotgebühren' },
        savingsPlan: { value: 'ab 25 €', label: 'Sparplan pro Monat' },
        funds: { value: '100+', label: 'geprüfte ETFs und Fonds' },
      },
    },
    benefits: {
      title: 'Ihre Vorteile',
      items: {
        lowCost: {
          title: 'Kostengünstig',
          description: 'Keine Depotführungsgebühr und niedrige Fondskosten.',
        },
        flexible: {
          title: 'Flexibel sparen',
          description: 'Sparpläne ab 25 € – jederzeit anpassbar oder pausierbar.',
        },
        curated: {
          title: 'Geprüfte Auswahl',
          description: 'ETFs und Fonds, ausgewählt nach klaren Qualitätskriterien.',
        },
        sustainable: {
          title: 'Nachhaltig anlegen',
          description:
            'Portfolios mit Fokus auf Umwelt, Soziales und gute Unternehmensführung.',
        },
      },
    },
    options: {
      title: 'Welches Depot passt zu Ihnen?',
      popularBadge: 'Beliebt',
      cta: 'Depot anfragen',
      items: {
        basic: {
          title: 'Basis-Depot',
          description: 'Der einfache Einstieg für alle, die selbst entscheiden.',
          features: [
            'Einmalanlagen und Sparpläne',
            'Zugriff auf geprüfte ETFs',
            'Kein Mindestumsatz',
          ],
        },
        savings: {
          title: 'Sparplan-Depot',
          description: 'Regelmäßig investieren und langfristig Vermögen aufbauen.',
          features: [
            'Sparpläne ab 25 € pro Monat',
            'Automatische Wiederanlage',
            'Rate jederzeit änderbar',
          ],
        },
        sustainable: {
          title: 'Nachhaltiges Depot',
          description: 'Anlegen mit gutem Gewissen und klarer Strategie.',
          features: [
            'ESG-geprüfte Fonds und ETFs',
            'Persönliche Anlagestrategie',
            'Regelmäßiger Check-up',
          ],
        },
      },
    },
    steps: {
      title: 'In 3 Schritten zum Depot',
      items: {
        choose: {
          title: 'Depot wählen',
          description:
            'Gemeinsam klären wir Ziel, Anlagehorizont und passende Strategie.',
        },
        verify: {
          title: 'Online legitimieren',
          description:
            'Angaben ausfüllen und sich bequem per Video-Ident von zu Hause legitimieren.',
        },
        invest: {
          title: 'Anlegen und dranbleiben',
          description: 'Einmalanlage oder Sparplan starten – wir begleiten Sie laufend.',
        },
      },
    },
    faq: {
      title: 'Häufige Fragen',
      items: {
        cost: {
          question: 'Was kostet ein Depot?',
          answer:
            'Die Depotführung ist kostenfrei. Es fallen lediglich fondsinterne Kosten an – alle Kosten legen wir Ihnen vorab transparent offen.',
        },
        minimum: {
          question: 'Ab wie viel Geld kann ich starten?',
          answer:
            'Sparpläne starten ab 25 € im Monat. Einmalanlagen sind schon mit kleinen Beträgen möglich.',
        },
        duration: {
          question: 'Wie lange dauert die Eröffnung?',
          answer:
            'Die Angaben sind in wenigen Minuten ausgefüllt, die Legitimation per Video-Ident dauert etwa fünf Minuten.',
        },
        safety: {
          question: 'Ist mein Geld sicher?',
          answer:
            'Wertpapiere sind Sondervermögen und im Insolvenzfall der Depotbank geschützt. Kursschwankungen und Verluste sind trotzdem möglich.',
        },
      },
    },
    riskNote:
      'Hinweis: Kapitalanlagen sind mit Risiken verbunden, ein Verlust des eingesetzten Kapitals ist möglich. Die bisherige Wertentwicklung ist kein verlässlicher Indikator für die Zukunft. Diese Seite ist keine Anlageberatung.',
    cta: {
      title: 'Bereit für Ihr Depot?',
      description: 'Wir besprechen Ihr Ziel in einem kurzen, unverbindlichen Gespräch.',
      button: 'Erstgespräch anfragen',
    },
  },
  errorPage: {
    notFoundTitle: 'Seite nicht gefunden',
    notFoundDescription: 'Die gewünschte Seite existiert nicht oder ist noch in Arbeit.',
    failureTitle: 'Etwas ist schiefgelaufen',
    failureDescription:
      'Bitte laden Sie die Seite neu oder versuchen Sie es später erneut.',
    backToHome: 'Zur Startseite',
  },
}

export type Messages = typeof de
