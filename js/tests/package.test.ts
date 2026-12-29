import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { describe, it, expect } from 'vitest'

// Loads the built package by its own name, through the "exports" map, the way an installed copy is
// loaded. Plain Node processes are used because vitest resolves modules its own way.
const cwd = fileURLToPath(new URL('..', import.meta.url))
const run = (type: 'module' | 'commonjs', code: string) =>
  execFileSync(process.execPath, [`--input-type=${type}`, '-e', code], { cwd, encoding: 'utf8' }).trim()

const print = 'console.log(CopticCalendar.easterDate(2027).toString(), Object.keys(kiahk).sort().join())'

describe('package entry points', () => {
  const esm = run('module', `import * as kiahk from 'kiahk'; const { CopticCalendar } = kiahk; ${print}`)
  const cjs = run('commonjs', `const kiahk = require('kiahk'); const { CopticCalendar } = kiahk; ${print}`)

  it('loads with import', () => expect(esm).toMatch(/^2027-05-02 /))
  it('loads with require', () => expect(cjs).toMatch(/^2027-05-02 /))
  it('exports the same names both ways', () => expect(cjs).toBe(esm))
})
