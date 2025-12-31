# 自动生成 .d.ts 类型声明文件

## 实现方案

基于 `vue-tsc` 工具，在打包时自动为 Vue 组件生成 TypeScript 类型声明文件。

## 工作流程

执行 `npm run build-lib` 命令时，会依次执行以下步骤：

1. **构建 JavaScript 代码** (`build-lib:js`)
   - 使用 Vite 构建 UMD 格式的组件库
   - 输出 `vue3-niubility-uploader.umd.min.js`

2. **生成类型声明文件** (`build-lib:types`)
   - 使用 `vue-tsc` 生成所有 .vue 组件的类型声明
   - 配置文件：`tsconfig.lib.json`
   - 输出所有组件的 `.vue.d.ts` 文件

3. **生成主入口类型文件** (`scripts/generate-types.js`)
   - 自动创建 `lib/index.d.ts` 主入口文件
   - 导出 FileUploader 组件和所有子组件的类型

## 生成的文件

构建完成后，`lib` 目录包含：

```
lib/
├── vue3-niubility-uploader.umd.min.js    # UMD 格式组件
├── vue3-niubility-uploader.min.css       # 组件样式
├── index.d.ts                             # 主入口类型声明
├── FileUploader.vue.d.ts                  # FileUploader 组件类型
├── ImagePreviewer.vue.d.ts                # 图片预览组件类型
├── RenderSlot.vue.d.ts                    # 渲染插槽组件类型
├── UploadListDefault.vue.d.ts             # 默认列表组件类型
└── UploadListPictureCard.vue.d.ts         # 卡片列表组件类型
```

## 类型声明内容

生成的 `.d.ts` 文件包含：

- **组件暴露的方法**：`addFile`, `uploadFile`, `cancelUpload`, `pauseUpload`, `removeFile`, `uploadAll`, `removeAll`, `cancelAll`, `pauseAll`
- **事件类型**：`file-added`, `file-upload-progress`, `file-upload-complete`, `file-upload-error`, `file-upload-cancelled`, `file-upload-paused`, `file-removed`, `file-error`
- **插槽类型**：`default`, `upload-prepend`, `upload-append`

## 使用方式

用户在 IDE 中使用组件时，会获得完整的类型提示和自动补全：

```typescript
import FileUploader from 'vue3-niubility-uploader'

// 完整的类型提示
const uploader = ref<InstanceType<typeof FileUploader>>()

// 方法和参数都有类型提示
uploader.value?.uploadFile('file-id')
```

## 配置文件

### tsconfig.lib.json

专门用于生成类型声明的 TypeScript 配置：

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "declaration": true,
    "declarationDir": "./lib",
    "emitDeclarationOnly": true
  },
  "include": [
    "src/components/uploader/**/*",
    "src/components/uploader/*.vue"
  ]
}
```

### scripts/generate-types.js

自动生成主入口类型文件的脚本：

```javascript
// 创建 lib/index.d.ts
// 导出所有组件的类型声明
```

## 相关命令

```bash
# 完整构建（JS + 类型）
npm run build-lib

# 仅构建 JS
npm run build-lib:js

# 仅生成类型
npm run build-lib:types
```

## IDE 支持

生成的类型声明文件提供：

- ✅ 组件属性的类型提示
- ✅ 事件类型的自动补全
- ✅ 暴露方法的参数类型
- ✅ 插槽 props 的类型定义
- ✅ 完整的 TypeScript 类型检查
