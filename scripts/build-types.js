import { execSync } from 'child_process'
import { readdirSync, readFileSync, writeFileSync, rmSync, existsSync, copyFileSync, mkdirSync } from 'fs'
import { resolve, dirname } from 'path'
import path from 'node:path';

console.log('🔨 开始生成类型声明文件...\n')

// 1. 运行 vue-tsc 生成类型
console.log('1️⃣ 运行 vue-tsc...')
try {
  execSync('vue-tsc -p tsconfig.lib.json --emitDeclarationOnly', {
    stdio: 'inherit',
    cwd: process.cwd()
  })
  console.log('✓ 类型声明生成完成\n')
} catch (error) {
  console.error('✗ 类型声明生成失败:', error.message)
  process.exit(1)
}

const libDir = resolve(process.cwd(), 'lib')

// 2. 移动 FileUploader.vue.d.ts 到 lib 根目录
console.log('2️⃣ 整理文件结构...')

/* const sourceFile = resolve(libDir, 'components/uploader/FileUploader.vue.d.ts')
const targetFile = resolve(libDir, 'FileUploader.vue.d.ts')

if (existsSync(sourceFile)) {
  copyFileSync(sourceFile, targetFile)
  console.log('  ✓ 移动 FileUploader.vue.d.ts 到 lib 目录')
} */



// 删除其他不需要的 .d.ts 文件
const files = readdirSync(resolve(libDir, 'components/uploader'))
const dtsFiles = files.filter(f => f.endsWith('.d.ts'))

dtsFiles.forEach(file => {
  /* if (file !== 'FileUploader.vue.d.ts') {
    const filePath = resolve(libDir, file)
    rmSync(filePath, { force: true })
  } */
  const fileName = path.parse(file).name
  const filePath = resolve(libDir, 'components/uploader/' + file)
  copyFileSync(filePath, resolve(libDir, fileName + '.ts'))
  console.log(`  ✓ 移动 ${file} 到 lib 目录`)
})

// 删除 components 子目录
const componentsPath = resolve(libDir, 'components')
if (existsSync(componentsPath)) {
  rmSync(componentsPath, { recursive: true, force: true })
  console.log('  ✓ 删除 lib/components 目录')
}

/* // 3. 生成简洁的 index.d.ts
const indexDtsContent = `// Type definitions for vue3-niubility-uploader
import FileUploader from './FileUploader.vue'

declare const FileUploaderWithVersion: typeof FileUploader & {
  version: string
}

export default FileUploaderWithVersion
export { FileUploaderWithVersion as FileUploader }
`

const indexDtsPath = resolve(libDir, 'index.d.ts')
writeFileSync(indexDtsPath, indexDtsContent, 'utf-8')
console.log('  ✓ 生成 lib/index.d.ts')

console.log('\n✅ 类型声明文件生成完成！')
console.log('   - lib/FileUploader.vue.d.ts')
console.log('   - lib/index.d.ts\n') */
