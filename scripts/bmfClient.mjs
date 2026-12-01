// Shared client for the BMF's official external wage-tax interface (bmf-steuerrechner.de).
// The year selects the interface version; the access code is the same for all years.
const DEFAULT_YEAR = 2026
const ACCESS_CODE = 'LSt2026ext'
const CONCURRENCY = 4

// First CLI argument = tax year (e.g. `node scripts/generateBmfFixtures.mjs 2025`)
export function readYearArgument() {
  const year = Number(process.argv[2] ?? DEFAULT_YEAR)
  if (!Number.isInteger(year)) throw new Error(`Invalid tax year: ${process.argv[2]}`)
  return year
}

// Seeded PRNG so random cases are reproducible
export function mulberry32(seed) {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const readOutput = (xml, name) => {
  const match = xml.match(new RegExp(`<ausgabe name="${name}" value="(-?\\d+)"`))
  if (!match) throw new Error(`Output ${name} missing`)
  return Number(match[1])
}

// Optional case fields (amounts in cents): lzzfreib = monthly Freibetrag, pkv 0|1|2, pkpv,
// pkpvagz = private premium and employer subsidy, krv / alv = exempt from pension / unemployment.
const toQuery = (testCase) => {
  const query = new URLSearchParams({
    LZZ: '2',
    RE4: String(testCase.re4),
    STKL: String(testCase.stkl),
    KVZ: String(testCase.kvz),
    PVZ: String(testCase.pvz),
    PVA: String(testCase.pva),
    PVS: String(testCase.pvs),
    ZKF: String(testCase.zkf),
    R: String(testCase.r),
    ALV: String(testCase.alv ?? 0),
    KRV: String(testCase.krv ?? 0),
    PKV: String(testCase.pkv ?? 0),
  })
  if (testCase.lzzfreib) query.set('LZZFREIB', String(testCase.lzzfreib))
  if (testCase.pkpv) query.set('PKPV', String(testCase.pkpv))
  if (testCase.pkpvagz) query.set('PKPVAGZ', String(testCase.pkpvagz))
  return query
}

async function queryBmf(testCase, year) {
  const endpoint = `https://www.bmf-steuerrechner.de/interface/${year}Version1.xhtml?code=${ACCESS_CODE}`
  for (let attempt = 1; attempt <= 4; attempt += 1) {
    try {
      const response = await fetch(`${endpoint}&${toQuery(testCase)}`, {
        headers: { 'User-Agent': 'Mozilla/5.0' },
        signal: AbortSignal.timeout(30_000),
      })
      const xml = await response.text()
      if (!xml.includes(`jahr="${year}"`)) throw new Error(`BMF did not answer for ${year}`)
      return {
        ...testCase,
        lstlzz: readOutput(xml, 'LSTLZZ'),
        solzlzz: readOutput(xml, 'SOLZLZZ'),
        bk: readOutput(xml, 'BK'),
      }
    } catch (error) {
      if (attempt === 4) throw error
      await new Promise((resolve) => setTimeout(resolve, 800 * attempt))
    }
  }
}

export async function queryAllCases(cases, year) {
  const results = new Array(cases.length)
  let nextIndex = 0
  async function worker() {
    while (nextIndex < cases.length) {
      const index = nextIndex
      nextIndex += 1
      results[index] = await queryBmf(cases[index], year)
      if (index % 50 === 0) console.log(`${index}/${cases.length}`)
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker))
  return results
}
