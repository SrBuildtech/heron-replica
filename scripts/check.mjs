import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const baseline = JSON.parse(readFileSync('scripts/baseline.json', 'utf8'))
const changes = []
for (const [file, expected] of Object.entries(baseline)) {
  const bytes = readFileSync('dist/' + file)
  if (createHash('sha256').update(bytes).digest('hex') !== expected) changes.push(file)
}
assert.deepEqual(changes, [], 'Unexpected changes to the published site')
console.log('Matched all ' + Object.keys(baseline).length + ' baseline files')
