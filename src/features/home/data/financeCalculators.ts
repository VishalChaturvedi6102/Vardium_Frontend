import {
  ArrowLeftRight,
  Baby,
  BadgePercent,
  Building2,
  CalendarClock,
  Car,
  ChartLine,
  Clock,
  CreditCard,
  Gift,
  GraduationCap,
  HandCoins,
  Heart,
  Home,
  Landmark,
  Layers,
  PiggyBank,
  ReceiptText,
  Scale,
  ShieldCheck,
  Store,
  Wallet,
  Warehouse,
} from 'lucide-react'
import type { FinanceCalculator, FinanceCalculatorGroupId } from '@/features/home/types'

// 2 rows x 4 columns on desktop, 3 rows x 2 columns on mobile
export const CALCULATORS_PER_PAGE = 8
export const MOBILE_CALCULATORS_PER_PAGE = 6

// Display order of the groups on the home page; copy lives in i18n `calculators.groups`.
export const financeCalculatorGroupIds: FinanceCalculatorGroupId[] = [
  'salaryAndTax',
  'retirement',
  'health',
  'financing',
  'benefits',
  'otherTaxes',
]

// `id` doubles as the URL slug of the calculator page.
export const financeCalculators: FinanceCalculator[] = [
  { id: 'brutto-netto', icon: Wallet, groupId: 'salaryAndTax' },
  { id: 'pendlerpauschale', icon: Car, groupId: 'salaryAndTax' },
  { id: 'bav', icon: Building2, groupId: 'retirement' },
  { id: 'ruerup-steuervorteil', icon: ReceiptText, groupId: 'retirement' },
  { id: 'rentenrechner', icon: Landmark, groupId: 'retirement' },
  { id: 'rentenpunkte', icon: Layers, groupId: 'retirement' },
  { id: 'riester-rente', icon: PiggyBank, groupId: 'retirement' },
  { id: 'witwenrente', icon: Heart, groupId: 'retirement' },
  { id: 'gkv-vs-pkv', icon: ArrowLeftRight, groupId: 'health' },
  { id: 'gkv-vergleich', icon: BadgePercent, groupId: 'health' },
  { id: 'fondssparplan', icon: ChartLine, groupId: 'financing' },
  { id: 'baufinanzierung', icon: Warehouse, groupId: 'financing' },
  { id: 'privatkredit', icon: CreditCard, groupId: 'financing' },
  { id: 'arbeitslosengeld', icon: HandCoins, groupId: 'benefits' },
  { id: 'kurzarbeitergeld', icon: Clock, groupId: 'benefits' },
  { id: 'elterngeld', icon: Baby, groupId: 'benefits' },
  { id: 'bafoeg', icon: GraduationCap, groupId: 'benefits' },
  { id: 'bafoeg-rueckzahlung', icon: CalendarClock, groupId: 'benefits' },
  { id: 'grundsicherung', icon: Home, groupId: 'benefits' },
  { id: 'schonvermoegen', icon: ShieldCheck, groupId: 'benefits' },
  { id: 'erbschaftsteuer', icon: Scale, groupId: 'otherTaxes' },
  { id: 'schenkungsteuer', icon: Gift, groupId: 'otherTaxes' },
  { id: 'gewerbesteuer', icon: Store, groupId: 'otherTaxes' },
]
