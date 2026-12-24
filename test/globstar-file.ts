import { sep } from 'path'
import { assert, test } from 'ubqtest'
import './00-setup.js'
import { fileURLToPath } from 'url'
import { glob } from '../src/index.js'

process.chdir(fileURLToPath(new URL('./fixtures', import.meta.url)))

const j = (a: string[]) => a.map(s => s.split('/').join(sep)).sort()

// a/b/c/d is a file in the fixtures. Bash with globstar does not
// match a file with a trailing `**`.
test('trailing ** does not match a file', async () => {
  const pattern = 'a/b/c/d/**'
  assert.deepEqual(glob.globSync(pattern).sort(), [])
  assert.deepEqual((await glob(pattern)).sort(), [])
})

test('trailing ** still matches a directory and its children', async () => {
  const pattern = 'a/b/**'
  const expect = j(['a/b', 'a/b/c', 'a/b/c/d'])
  assert.deepEqual(glob.globSync(pattern).sort(), expect)
  assert.deepEqual((await glob(pattern)).sort(), expect)
})

test('** still matches files', async () => {
  const matches = glob.globSync('**/d')
  assert.ok(matches.includes(`a/b/c/d`.split('/').join(sep)))
})
