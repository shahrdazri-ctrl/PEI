import { defineConfig, normalizePath } from 'vite'
import { include, sceneFile } from './sourceFiles.js'

const dependencies = new Set()
export default defineConfig({
  base: './',
  define: { __STUDY__: process.env.STUDY === '1' },
  server: {
    watch: { ignored: ['**/Charlottetown.html', '**/qa/test.html', '**/qa/frames/**', '**/.cache/**'] }
  },
  plugins: [{
    name: 'charlottetown-streets',
    enforce: 'pre',
    transform(source, id) {
      if (id.split('?')[0] !== normalizePath(sceneFile)) return
      dependencies.clear()
      return {
        code: include(source, new Set(), file => {
          this.addWatchFile(file)
          dependencies.add(normalizePath(file))
        }),
        map: null
      }
    },
    handleHotUpdate({ file, server }) {
      if (dependencies.has(normalizePath(file))) {
        const street = server.moduleGraph.getModuleById(normalizePath(sceneFile))
        if (street) server.moduleGraph.invalidateModule(street)
        server.ws.send({ type: 'full-reload' })
        return []
      }
    }
  }],
  build: {
    target: 'es2022',
    assetsInlineLimit: 0,
    sourcemap: true,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [{ name: 'three', test: /node_modules[\\/]three[\\/]/ }]
        }
      }
    }
  }
})
