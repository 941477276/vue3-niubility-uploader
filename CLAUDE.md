# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**vue3-niubility-uploader** is a Vue 3 file upload component library that provides comprehensive file upload functionality including:
- Single/multiple file uploads with drag-and-drop support
- Large file chunking with configurable chunk size (default 5MB)
- Resumable uploads with breakpoint support
- Concurrent upload control (default: 3 concurrent uploads)
- Multiple display modes (list view and picture card view)
- Internationalization (Chinese/English/Traditional Chinese)

## Development Commands

### Primary Development Workflow
```bash
npm run dev                # Start Vite dev server (port 5173)
npm run build              # Type-check and build for production
npm run type-check         # Run TypeScript type checking only
npm run lint               # Run ESLint with auto-fix
npm run format             # Format code with Prettier
```

### Library Builds (for npm package)
```bash
npm run build-lib          # Generate types + build UMD bundle (complete library build)
npm run build-lib:types    # Only generate .d.ts files in lib/ (via scripts/build-types.js)
npm run build-lib:js       # Only build UMD bundle
```

**Important**: `build-lib:types` runs `scripts/build-types.js` which:
1. Runs `vue-tsc -p tsconfig.lib.json --emitDeclarationOnly` to generate declarations
2. Moves `FileUploader.vue.d.ts` from `lib/components/uploader/` to `lib/` root
3. Deletes `lib/components/` directory and other intermediate files
4. Creates minimal `lib/index.d.ts` for package entry

**Final lib output**:
- `vue3-niubility-uploader.umd.min.js` (100 KB) - UMD bundle
- `vue3-niubility-uploader.min.css` (14 KB) - Component styles
- `FileUploader.vue.d.ts` (8.6 KB) - Component type declarations
- `index.d.ts` (269 B) - Package entry type declarations

### Testing
```bash
npm run test:unit          # Run Vitest unit tests
```

### Rules

### Development Server for Upload Testing
The project includes an Express server for testing uploads. To use it:
```bash
cd src/node-server
npm install
npm run start              # Start on port 3001
```

The test server provides endpoints:
- `POST /upload` - Single file upload
- `POST /upload/init` - Initialize chunked upload
- `POST /upload/chunk` - Upload file chunk
- `POST /upload/finalize` - Merge chunks

## Architecture

### Component Structure

**Main Entry Point:** `src/components/uploader/FileUploader.vue` (1,727 lines)

The component is built using Vue 3 Options API (not Composition API) and follows this architecture:

1. **Core Upload Logic** (`upload-utils.js`)
   - `uploadSingleFile()` - Handles single file uploads using XMLHttpRequest
   - `uploadChunk()` - Manages chunked uploads with concurrency control
   - `invokeRequestHandler()` - Validates and calls user's request handler
   - Formatting utilities: `formatSpeed()`, `formatTime()`, `formatFileSize()`
   - File detection: `isImageFile()`, `getFileIcon()`

2. **Upload List Components**
   - `UploadListDefault.vue` - Traditional list view with progress bars
   - `UploadListPictureCard.vue` - Grid view for image uploads
   - `ImagePreviewer.vue` - Modal image viewer

3. **Internationalization**
   - Custom locale system (not vue-i18n for the component itself)
   - `localeMixin.js` provides `t()` and `nbt()` translation methods
   - Language files in `src/components/uploader/locale/lang/`
   - Integrates with app-level vue-i18n instance for the demo site

### FileData State Model

Each file is represented by a FileData object containing:
- **Basic info:** `id`, `file`, `name`, `size`, `previewUrl`
- **Upload status:** `status` ('pending'|'checking'|'uploading'|'completed'|'error'|'cancelled'|'paused')
- **Progress tracking:** `progress`, `loaded`, `speed`, `remainingTime`
- **Chunk data:** `chunks`, `currentChunk`, `uploadedChunks`, `chunkQueue`, `activeChunks`, `uploadedChunkSet`
- **Chunk progress:** `chunkProgressMap` (Map of chunkIndex -> progress)
- **Request object:** `xhr` (XMLHttpRequest)

### Upload Flow

1. **File Selection** (input change or drag-drop)
2. **Validation** (`accept`, `maxSize`, `limit`, `fileChange` hook)
3. **Create FileData object** with unique ID
4. **Optional:** `autoUpload` or manual trigger via API
5. **For chunked uploads:**
   - Split file into chunks
   - Manage chunk queue with concurrency control
   - Track individual chunk progress in `chunkProgressMap`
   - Call `beforeUpload` hook for initialization
   - Call `chunkUploadCompleted` hook after all chunks uploaded
6. **For single uploads:** Direct XMLHttpRequest with progress tracking
7. **Progress updates** via callback
8. **Complete/error/cancelled** handling

### Build Configuration

The project uses **Vite for all builds** (migrated from Webpack):

- **Development** (`vite.config.ts`) - Demo site with HMR
- **Library** (`vite.lib.config.ts`) - npm package distribution
  - Entry: `src/components/uploader/index.ts`
  - Outputs UMD bundle to `lib/` directory
  - External: Vue (not bundled)
  - Minification: Terser (drops console/debugger)

**Type Declaration Generation** (`tsconfig.lib.json`)
- Uses `vue-tsc` to generate .d.ts files from .vue components
- Configured to only include core library files
- Paths alias: `@/*` → `./src/*`
- Declaration output: `lib/` directory
- Requires `src/vue-shim.d.ts` for Vue module declarations

### Styling & Theming

Main styles in `src/components/uploader/uploader.scss` with CSS variables:
```css
--uploader-primary-color: #409eff;
--uploader-success-color: #67c23a;
--uploader-warning-color: #e6a23c;
--uploader-danger-color: #f56c6c;
--uploader-border-color: #dcdfe6;
--uploader-bg-color: #f5f7fa;
```

## Code Conventions

- **Component API:** Options API (not Composition API) for main component
- **State management:** Component-local state, no Vuex/Pinia
- **i18n:** Custom mixin-based system for component, vue-i18n for demo app
- **Styling:** SCSS with BEM-like naming, scoped styles
- **Code style:** Prettier config (no semicolons, single quotes, 100 char width)
- **TypeScript:** Project references for app/node/vitest, path alias `@/*` → `./src/*`

## Key Props & Configuration

**Required:**
- `requestHandler` - Function returning upload request config ({ url, method, data })

**Common options:**
- `accept`, `multiple`, `limit`, `maxSize` - File restrictions
- `drag`, `autoUpload`, `disabled` - Behavior control
- `listType` ('default'|'picture-card') - Display mode
- `useChunkedUpload`, `chunkSize`, `maxConcurrentUploads` - Chunk configuration

**Lifecycle hooks:**
- `beforeUpload(fileData)` - Pre-upload validation/init
- `beforeUploadChunk(fileData)` - Pre-chunk validation
- `chunkUploadCompleted(fileData)` - After all chunks uploaded
- `fileChange(fileList)` - File selection validation
- `respondHandler(response)` - Response processing

## Important Implementation Details

1. **XMLHttpRequest vs Fetch:** Uses XMLHttpRequest (not Fetch) for upload progress support and cancellation via `xhr.abort()`
2. **Concurrency control:** Chunk queue system with `activeChunks` counter and `maxConcurrentUploads` limit
3. **Progress calculation:** Chunked uploads use `chunkProgressMap` to aggregate progress across all chunks
4. **Speed calculation:** Uses `speedSamples` array for smooth speed display
5. **File validation:** Happens at file selection time via `accept`, `maxSize`, `limit`, and `fileChange` hook
6. **Error handling:** Standardized error objects with code and message, user-defined via callbacks

## Key Files Reference

### Core Library
- `src/components/uploader/FileUploader.vue` - Main component (1,390 lines, Options API)
- `src/components/uploader/upload-utils.js` - Core upload functions and utilities
- `src/components/uploader/index.ts` - Entry point with `install()` method for Vue.use()
- `src/components/uploader/uploader.scss` - Main component styles

### Supporting Components
- `src/components/uploader/UploadListDefault.vue` - List view display
- `src/components/uploader/UploadListPictureCard.vue` - Picture card grid display
- `src/components/uploader/ImagePreviewer.vue` - Modal image viewer
- `src/components/uploader/RenderSlot.vue` - Slot rendering helper (Composition API)

### Build Configuration
- `vite.lib.config.ts` - Library build configuration (UMD bundle)
- `tsconfig.lib.json` - TypeScript declaration generation config
- `scripts/build-types.js` - Type declaration generation and cleanup script

### i18n System
- `src/components/uploader/locale/index.js` - Core t(), use(), i18n() functions
- `src/components/uploader/locale/localeMixin.js` - Vue mixin for nbt() template method
- `src/components/uploader/locale/useLocale.js` - Composition API wrapper (integrates with vue-i18n)
- `src/components/uploader/locale/lang/` - Language packs (zh-CN.js, en.js, zh-TW.js)

## Common Issues & Solutions

### Type Declaration Errors
- **"Cannot find module '*.vue'"**: Ensure `src/vue-shim.d.ts` exists and is included in `tsconfig.lib.json`
- **"Cannot find module '@/version'"**: Ensure `tsconfig.lib.json` has `paths: { "@/*": ["./src/*"] }`
- **"Implicit 'any' type"**: Add explicit type annotations to `src/components/uploader/index.ts` (e.g., `app: App`)

### Build Issues
- **Empty lib output**: Ensure `src/components/uploader/index.ts` exists and properly exports FileUploader
- **Missing .d.ts files**: Run `npm run build-lib:types` separately, check console for vue-tsc errors
- **"FileUploader.vue.d.ts not found"**: The build script should copy it from `lib/components/uploader/` to `lib/`

### Development Issues
- **i18n not working**: Ensure `uploaderLangUtil.i18n()` is called in `src/main.ts` to wire component to app's vue-i18n
- **Uploads failing**: Check test server is running on port 3001 (`cd src/node-server && npm start`)
- **Hot reload not working**: Clear cache with `rm -rf node_modules/.vite` then restart dev server
- **Vite version warnings**: Node.js 20.19+ or 22.12+ required (warnings can be ignored if build succeeds)

## Architectural Decisions

### Why Options API (not Composition API)?
- Component was originally built with Options API
- Mixin-based i18n system (localeMixin.js) relies on Options API
- Provides broader compatibility with both Vue 2 and Vue 3 patterns
- Easier migration path for Vue 2 users upgrading to Vue 3

### Why XMLHttpRequest (not Fetch)?
- Native upload progress tracking via `xhr.upload.onprogress` event
- Built-in cancellation support via `xhr.abort()`
- Wider browser compatibility for upload scenarios
- Progress events are essential for real-time chunk upload tracking

### Why Custom i18n (not vue-i18n)?
- Component should be dependency-free for standalone usage
- Users can integrate with their own vue-i18n instance if desired
- Minimal bundle size impact
- Provides fallback translations for out-of-the-box usage

### Why UMD Build (not ES modules)?
- Single bundle works in all environments (browser script tag, AMD, CommonJS)
- Simpler distribution model for npm package
- Vue is externalized (not bundled), reducing bundle size
- Maximum compatibility with different module systems
