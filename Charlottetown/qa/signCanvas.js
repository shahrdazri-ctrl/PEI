import assert from 'node:assert/strict'
import { signCanvas } from '../src/signCanvas.js'

const draws = []
let allocations = 0
globalThis.document = {
  createElement(tag) {
    assert.equal(tag, 'canvas')
    allocations++
    const canvas = { getContext: () => context }
    const context = {
      canvas,
      fillStyle: '#000',
      clearRect(...args) { draws.push(['clear', ...args]) },
      fillRect(...args) { draws.push(['rect', this.fillStyle, ...args]) },
      fillText(...args) { draws.push(['text', this.fillStyle, ...args]) },
      measureText(value) { return {width: value.length * 8} },
      createLinearGradient() { return {addColorStop(pos, c) { draws.push(['stop', pos, c]) }} }
    }
    return canvas
  }
}

let phrase = 'Fitzroy'
let calls = 0
const render = signCanvas(320, 64, g => {
  calls++
  g.fillStyle = '#ddd'
  g.fillRect(0, 0, 320, 64)
  g.fillStyle = '#314'
  g.fillText(phrase, 30, 40)
  g.clearRect(6, 7, 4, 1)
})
phrase = 'Changed later'
assert.equal(calls, 1)
assert.equal(allocations, 0)
assert.deepEqual(draws, [])
const canvas = render()
assert.equal(render(), canvas)
assert.equal(calls, 1)
assert.equal(allocations, 1)
assert.deepEqual([canvas.width, canvas.height], [320, 64])
assert.deepEqual(draws, [
  ['rect', '#ddd', 0, 0, 320, 64],
  ['text', '#314', 'Fitzroy', 30, 40],
  ['clear', 6, 7, 4, 1]
])

// Layout needs a real context. Paint the earlier commands once, keep
// the same style and preserve methods captured before the first query.
draws.length = 0
const measured = signCanvas(128, 128, g => {
  g.fillStyle = '#745'
  const fill = g.fillText
  g.fillRect(1, 1, 3, 2)
  const width = g.measureText('232').width
  g.createLinearGradient(0, 0, 0, 1).addColorStop(.8, '#faf')
  fill('232', width, 1)
})
assert.equal(allocations, 2)
assert.equal(measured(), measured())
assert.equal(allocations, 2)
assert.deepEqual(draws, [
  ['rect', '#745', 1, 1, 3, 2],
  ['stop', .8, '#faf'],
  ['text', '#745', '232', 24, 1]
])
delete globalThis.document
console.log('Sign recording, first use, lettering, layout and gradient fallback passed')
