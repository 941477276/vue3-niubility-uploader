import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import { fileURLToPath } from 'node:url'
import fs from 'node:fs'
import path from 'node:path'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

// Helper function to recursively collect all JS files in a directory
function collectJsFiles(dir, baseDir) {
  const files = {}
  const entries = fs.readdirSync(dir, { withFileTypes: true })

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name)
    const relativePath = path.relative(baseDir, fullPath).replace(/\\/g, '/')

    if (entry.isDirectory()) {
      Object.assign(files, collectJsFiles(fullPath, baseDir))
    } else if (entry.isFile() && (entry.name.endsWith('.js') || entry.name.endsWith('.ts'))) {
      // Remove extension to use as entry key
      const entryKey = relativePath.replace(/\.(js|ts)$/, '')
      files[entryKey] = fullPath
    }
  }

  return files
}

export default defineConfig({
  plugins: [
    vue(),
    {
      name: 'compile-locale-files',
      async writeBundle() {
        // Compile locale files using Vite's build
        const { build } = await import('vite')

        // Automatically discover all locale files
        const localeDir = resolve(__dirname, 'src/components/uploader/locale')
        const localeFiles = collectJsFiles(localeDir, localeDir)

        console.log(`✓ Found ${Object.keys(localeFiles).length} locale files to compile`)

        // Build locale files separately using build.lib mode
        for (const [entryKey, entryPath] of Object.entries(localeFiles)) {
          await build({
            root: __dirname,
            build: {
              outDir: 'lib/locale',
              emptyOutDir: false,
              lib: {
                entry: entryPath,
                formats: ['es'],
                fileName: () => `${entryKey}.js`
              },
              rollupOptions: {
                // Externalize all locale/lang files to avoid bundling them
                external: [/\.\/lang\/.*/, /^\.\/lang\//]
              }
            },
            target: 'es2015'
          })
        }
        console.log(`✓ Compiled ${Object.keys(localeFiles).length} locale files to lib/locale`)
      }
    }
  ],

  build: {
    outDir: 'lib',
    emptyOutDir: false,

    lib: {
      entry: resolve(__dirname, 'src/components/uploader/index.ts'),
      formats: ['es'],
      fileName: () => 'index.js'
    },

    rollupOptions: {
      // Externalize vue and all locale files
      external: ['vue', /^\.\/locale\/.*/, /\.\/locale\/.*/, /\/locale\//]
    },

    // Target: ES modules (using esnext for latest ES standard)
    target: 'es2015',

    // Minify configuration
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true
      }
    }
  },

  resolve: {
    alias: {
      '@': resolve(__dirname, './src')
    }
  }
})
