import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import { fileURLToPath } from 'node:url'
import fs from 'node:fs'
import path from 'node:path'
import packageJson from './package.json'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

fs.writeFileSync(path.resolve(__dirname, './src/version.ts'), `
  // 该文件由 vite.config.js 自动生成，请勿手动修改；
  export const version = "${packageJson.version}";
`, 'utf-8');


const outPutDir = 'lib'
const ouputFileName = 'vue3-niubility-uploader.umd.min'
// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    {
      name: 'copy-typescript-decoration-file',
      closeBundle(error) {
        if (error) {
          return console.log(error)
        }
        fs.copyFileSync(path.resolve(__dirname, './lib/FileUploader.vue.d.ts'), path.resolve(__dirname, `./lib/${ouputFileName}.d.ts`))
      },
    }
  ],

  build: {
    outDir: outPutDir,
    emptyOutDir: false, // 是否清空输出文件夹

    lib: {
      // 主入口 - UMD 格式
      entry: resolve(__dirname, 'src/components/uploader/index.ts'),
      name: 'Vue3NiubilityUploader',
      formats: ['umd'],
      fileName: (format) => {
        return `${ouputFileName}.js`
      },
      cssFileName: 'vue3-niubility-uploader',
    },

    rollupOptions: {
      // 外部化依赖，不打包进bundle
      external: ['vue'],

      output: {
        // 全局变量名称（用于UMD格式）
        globals: {
          vue: 'Vue'
        },

        // 为 UMD 格式保留默认导出
        exports: 'named'
      }
    },

    // CSS 代码拆分
    cssCodeSplit: false,

    // 设置最终构建的浏览器兼容性目标
    target: 'es2015',

    // 压缩配置
    minify: 'terser',
    terserOptions: {
      compress: {
        // 移除console语句
        drop_console: true,
        // 移除debugger语句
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
