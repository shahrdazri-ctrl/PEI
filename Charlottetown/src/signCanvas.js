// Delay allocating each sign's pixel buffer until its part of town is
// visible. Record at construction time so loops and seeded details such
// as flaking paint have the same values as in the surrounding geometry.
const paintOps = new Set([
  'arc', 'arcTo', 'beginPath', 'bezierCurveTo', 'clearRect', 'clip',
  'closePath', 'ellipse', 'fill', 'fillRect', 'fillText', 'lineTo',
  'moveTo', 'quadraticCurveTo', 'rect', 'resetTransform', 'restore',
  'rotate', 'roundRect', 'save', 'scale', 'setTransform', 'stroke',
  'strokeRect', 'strokeText', 'transform', 'translate'
])

export function signCanvas(width, height, draw) {
  let pending = []
  let context
  function paint() {
    if (context) return context.canvas
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    context = canvas.getContext('2d')
    for (const [key, args, value] of pending) {
      if (args) context[key](...args)
      else context[key] = value
    }
    pending = null
    return canvas
  }

  // Layout queries such as measureText require a real context. Replay
  // the drawing so far, then use that same context for all later calls.
  const recorder = new Proxy({}, {
    get(_, key) {
      if (pending && paintOps.has(key)) {
        return (...args) => {
          if (pending) pending.push([key, args])
          else context[key](...args)
        }
      }
      paint()
      const value = context[key]
      return typeof value === 'function' ? value.bind(context) : value
    },
    set(_, key, value) {
      if (pending) pending.push([key, null, value])
      else context[key] = value
      return true
    }
  })
  draw(recorder)
  return paint
}
