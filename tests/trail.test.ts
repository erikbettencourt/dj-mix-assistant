import assert from 'node:assert/strict'
import test from 'node:test'
import { asReference, cutTrail, readTrail, startTrail, step } from '../src/utils/trail.ts'

const first = { id: 'a', title: 'First', artist: 'One', bpm: 120, key: '8A', camelotKey: '8A' }
const match = {
  id: 'b', title: 'Second', artist: 'Two', bpm: 122, key: '6A', camelotKey: '6A',
  originalKey: '6A', originalBpm: 122, adjustedBpm: 120, shiftedKey: '8A', shiftedCamelotKey: '8A',
  compatibility: { type: 'transposed' as const, semitoneShift: 2, bpmAdjustment: -1.6, description: '+2', score: 56 },
}

test('the first track is matched as it is, and later ones as they sound in the mix', () => {
  assert.deepEqual(asReference(first), first)
  const { bpm, key, camelotKey } = asReference(match)
  assert.deepEqual({ bpm, key, camelotKey }, { bpm: 120, key: '8A', camelotKey: '8A' })
})

test('stepping adds a track and never changes the trail an older page saved', () => {
  const one = startTrail(first), two = step(one, match)
  assert.deepEqual(one.map(t => t.id), ['a'])
  assert.deepEqual(two.map(t => t.id), ['a', 'b'])
  assert.deepEqual(cutTrail(two, 0), one)
})

test('a saved trail is read back only for the library it came from', () => {
  const state = { libraryId: '1', trail: startTrail(first) }
  assert.deepEqual(readTrail(state, '1'), [first])
  assert.equal(readTrail(state, '2'), null)
  assert.equal(readTrail(null, '1'), null)
  assert.equal(readTrail(state, ''), null) // after a reload, before anything is loaded
})
