import lightingUrl from '../assets/ao.bin?url'
import cells from '../assets/cells.json'

// Vite serves the light buffer as a separate file. The optional portable
// export embeds the same data, deflated for browsers opened offline.
export async function loadBakedLight() {
  try {
    if (!lightingUrl) return {}
    let bytes
    if (lightingUrl.startsWith('deflate,')) {
      const raw = atob(lightingUrl.slice(8))
      const data = new Uint8Array(raw.length)
      for (let i = 0; i < data.length; ++i) data[i] = raw.charCodeAt(i)
      const stream = new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate'))
      bytes = await new Response(stream).arrayBuffer()
    } else {
      const result = await fetch(lightingUrl)
      if (!result.ok) throw new Error('Could not load lighting data')
      bytes = await result.arrayBuffer()
    }
    return { samples: new Uint8Array(bytes), cells }
  } catch (error) {
    console.warn('Baked light unavailable', error)
    return {}
  }
}
