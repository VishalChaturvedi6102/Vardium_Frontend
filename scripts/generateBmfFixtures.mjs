// Builds golden test data for the wage-tax engine from the BMF's official external interface
// (bmf-steuerrechner.de, "nur für die Überprüfung Ihrer Rechnung"). Run: npm run fixtures:bmf
// Other years: `npm run fixtures:bmf -- 2025` (default 2026). Yearly update: run it for the new
// year, add the fixture to the BMF test, then `npm test`.
import { writeFileSync } from 'node:fs'
import { mulberry32, queryAllCases, readYearArgument } from './bmfClient.mjs'

const YEAR = readYearArgument()
const OUTPUT_PATH = new URL(
  `../src/features/calculators/engine/fixtures/bmfWageTax${YEAR}.json`,
  import.meta.url,
)

// Fixed grid: monthly gross in cents, around the ceilings and tax-zone borders
const grossGridCents = [
  200_000, 234_567, 250_000, 300_000, 350_000, 400_000, 450_000, 500_000, 581_250,
  650_000, 750_000, 845_000, 950_000, 1_200_000, 2_000_000, 3_500_000, 5_000_000,
]
const taxClasses = [1, 2, 3, 4, 5, 6]
const variants = [
  { kvz: 2.9, pvz: 1, pva: 0, pvs: 0, zkf: 0, r: 0 },
  { kvz: 1.5, pvz: 1, pva: 0, pvs: 0, zkf: 0, r: 0 },
  { kvz: 3.4, pvz: 0, pva: 2, pvs: 0, zkf: 1, r: 1 },
  { kvz: 2.9, pvz: 0, pva: 0, pvs: 1, zkf: 0.5, r: 1 },
]

const cases = []
for (const taxClass of taxClasses) {
  for (const variant of variants) {
    for (const re4 of grossGridCents) cases.push({ stkl: taxClass, re4, ...variant })
  }
}

const random = mulberry32(YEAR)
for (let index = 0; index < 200; index += 1) {
  const hasChildren = random() < 0.5
  cases.push({
    stkl: 1 + Math.floor(random() * 6),
    re4: 200_000 + Math.floor(random() * 4_800_000),
    kvz: Math.round((1 + random() * 3.5) * 100) / 100,
    pvz: hasChildren ? 0 : 1,
    pva: hasChildren ? Math.floor(random() * 5) : 0,
    pvs: random() < 0.15 ? 1 : 0,
    zkf: Math.floor(random() * 5) / 2,
    r: random() < 0.4 ? 1 : 0,
  })
}

const results = await queryAllCases(cases, YEAR)
writeFileSync(OUTPUT_PATH, `${JSON.stringify(results)}\n`)
console.log(`Wrote ${results.length} BMF reference cases`)
