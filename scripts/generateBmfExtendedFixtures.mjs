// Golden data for the wage-tax options beyond the base set: tax-card Freibetrag, private health
// insurance (with/without employer subsidy), pension / unemployment exemption and the class V/VI limits.
// Run: npm run fixtures:bmf:extended [-- 2025] (see generateBmfFixtures.mjs for the base set).
import { writeFileSync } from 'node:fs'
import { queryAllCases, readYearArgument } from './bmfClient.mjs'

const YEAR = readYearArgument()

const OUTPUT_PATH = new URL(
  `../src/features/calculators/engine/fixtures/bmfWageTax${YEAR}Extended.json`,
  import.meta.url,
)

const taxClasses = [1, 2, 3, 4, 5, 6]
const noChildren = { kvz: 2.9, pvz: 1, pva: 0, pvs: 0, zkf: 0, r: 0 }
const withChildren = { kvz: 3.4, pvz: 0, pva: 2, pvs: 0, zkf: 1, r: 1 }
const saxonyVariant = { kvz: 2.9, pvz: 0, pva: 0, pvs: 1, zkf: 0.5, r: 1 }

const cases = []
const addGrid = (variants, grossGridCents, extras) => {
  for (const stkl of taxClasses) {
    for (const variant of variants) {
      for (const re4 of grossGridCents) {
        for (const extra of extras) cases.push({ stkl, re4, ...variant, ...extra })
      }
    }
  }
}

addGrid(
  [noChildren, withChildren, saxonyVariant, { ...noChildren, kvz: 1.5 }],
  [250_000, 400_000, 581_250, 750_000, 1_200_000],
  [{ lzzfreib: 10_000 }, { lzzfreib: 45_000 }],
)

// PKV 1 = no employer subsidy, 2 = with subsidy (PKPVAGZ); private insurance is exempt from ALV/KRV
addGrid(
  [noChildren, withChildren],
  [300_000, 500_000, 750_000, 1_200_000],
  [
    { pkv: 1, krv: 1, alv: 1, pkpv: 40_000 },
    { pkv: 2, krv: 1, alv: 1, pkpv: 60_000, pkpvagz: 30_000 },
    { pkv: 2, krv: 1, alv: 1, pkpv: 90_000, pkpvagz: 45_000 },
  ],
)

addGrid(
  [noChildren, withChildren],
  [300_000, 750_000, 1_200_000],
  [
    { krv: 1, alv: 0 },
    { krv: 0, alv: 1 },
    { krv: 1, alv: 1 },
  ],
)

// Class V/VI limits: private insurance without pension leaves a constant provision of 1,900 euros,
// so the taxable income runs through the second limit of both years while the gross sweeps 2,900 to
// 3,200 euros (step 2 euros). The tax function is nearly linear there, so only a dense sweep pins
// the limit down.
for (const stkl of [5, 6]) {
  for (let re4 = 290_000; re4 <= 320_000; re4 += 200) {
    cases.push({ stkl, re4, ...noChildren, pkv: 1, krv: 1, alv: 1, pkpv: 40_000 })
  }
}

const results = await queryAllCases(cases, YEAR)
writeFileSync(OUTPUT_PATH, `${JSON.stringify(results)}\n`)
console.log(`Wrote ${results.length} extended BMF reference cases`)
