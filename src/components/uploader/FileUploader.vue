<template>
  <div
    class="file-uploader"
    :class="{
      'drag-able': drag,
      'picture-card': listType === 'picture-card',
      'is-disabled': disabled
    }">

    <!--卡片样式-->
    <UploadListPictureCard
      v-if="listType === 'picture-card' && showFileList"
      :class="{
        'file-list-empty': fileList.length === 0,
      }"
      :files="fileList"
      :showUploadSpeed="showUploadSpeed"
      :showUploadStats="showUploadStats"
      :getStatusText="getStatusText"
      :getFileIcon="getFileIcon"
      :uploadFile="uploadFile"
      :pauseUpload="pauseUpload"
      :cancelUpload="cancelUpload"
      :removeFile="removeFile"
      :getStatusClass="getStatusClass"
      :formatFileSize="formatFileSize"
      :show-cancel-button="showCancelButton"
      :show-pause-button="showPauseButton"
      :show-remove-button="showRemoveButton"
      :simple-file-item="simpleFileItem"
      @file-preview="previewImage"></UploadListPictureCard>

    <slot name="upload-prepend" :files="fileList"></slot>

    <!-- 上传区域 -->
    <div
      v-show="!needHideUploader"
      class="upload-area"
      :class="{
        'dragover': isDragging,
        'is-disabled': disabled
      }"
      @click="openFileDialog"
      @drop="handleDrop"
      @dragover="handleDragOver"
      @dragleave="handleDragLeave">

      <slot :files="fileList">
        <div class="upload-dragger">
          <div class="upload-icon">
            <svg width="1em" height="1em" fill="currentColor" viewBox="0 0 1024 1024">
              <path
                d="M544.768 856.064V659.456h131.072L512 462.848 348.16 659.456h131.072v196.608H315.392v-2.048l-16.384 2.048c-69.632-2.048-127.488-26.112-173.568-72.192S55.296 679.936 53.248 610.304c1.364992-64.171008 22.356992-118.612992 62.976-163.328S208.555008 375.808 271.36 367.616c12.288-59.392 40.448-107.179008 84.48-143.36s96.084992-54.955008 156.16-56.32c60.075008 1.364992 112.128 20.139008 156.16 56.32S740.352 308.224 752.64 367.616c62.804992 8.192 114.516992 34.644992 155.136 79.36S969.387008 546.132992 970.752 610.304c-2.048 69.632-26.112 127.488-72.192 173.568S794.624 854.016 724.992 856.064l-16.384-2.048v2.048H544.768z"></path>
            </svg>
          </div>
          <p class="upload-text">
            <span v-if="drag"><!--拖放文件到此处 或-->{{ nbt('nbUploader.dragFileText') }}</span>
            <!--点击选择文件-->{{ nbt('nbUploader.chooseFileText') }}
          </p>
        </div>
      </slot>

      <input
        ref="fileInput"
        type="file"
        class="file-input"
        v-bind="fileInputAttrs"
        :multiple="multiple"
        :accept="accept"
        :disabled="disabled"
        @change="onFileInputChange">
    </div>

    <!-- Default 列表样式 -->
    <UploadListDefault
      v-if="listType === 'default' && showFileList"
      :class="{
        'file-list-empty': fileList.length === 0,
      }"
      :files="fileList"
      :showUploadSpeed="showUploadSpeed"
      :showUploadStats="showUploadStats"
      :getStatusText="getStatusText"
      :getFileIcon="getFileIcon"
      :uploadFile="uploadFile"
      :pauseUpload="pauseUpload"
      :cancelUpload="cancelUpload"
      :removeFile="removeFile"
      :getStatusClass="getStatusClass"
      :formatFileSize="formatFileSize"
      :parent-slots="$slots"
      :show-cancel-button="showCancelButton"
      :show-pause-button="showPauseButton"
      :show-remove-button="showRemoveButton"
      :simple-file-item="simpleFileItem"
      @file-preview="previewImage"></UploadListDefault>

    <slot name="upload-append" :files="fileList"></slot>

    <!-- 操作按钮 -->
    <div class="upload-actions" v-if="listType === 'default' && showUploadActionBar && fileList.length > 0">
      <div class="left-actions">
        <button class="action-btn remove-all-btn" @click="removeAll">{{ nbt('nbUploader.removeAll') }}<!--移除全部--></button>
        <button class="action-btn cancel-btn" @click="cancelAll">{{ nbt('nbUploader.cancelAll') }}<!--取消全部--></button>
        <button
          v-if="useChunkedUpload"
          class="action-btn cancel-btn"
          @click="pauseAll">
          {{ nbt('nbUploader.pauseAll') }}<!--暂停全部-->
        </button>
      </div>
      <div class="right-actions">
        <button class="action-btn upload-all-btn" @click="uploadAll">{{ nbt('nbUploader.uploadAll') }}<!--上传全部--></button>
      </div>
    </div>

    <!-- 图片预览组件 -->
    <ImagePreviewer
      :show="showPreview"
      :imageUrl="currentPreviewImageUrl"
      :imageName="currentPreviewImageName"
      @close="closePreview"
    />
  </div>
</template>

<script setup>
defineOptions({
  name: 'Vu3NiubilityUploader'
})

// 导入工具函数
import {
  uploadSingleFile,
  formatSpeed,
  formatTime,
  formatFileSize,
  generatePreviewUrl,
  isImageFile,
  getFileIcon, isFunction, isPromise, errorMsgs, invokeRequestHandler, defaultTimeout, simpleHash, base64ToBlob
} from './upload-utils.js';
import { commonProps } from './upload-list-props.js';
import { useLocale } from './locale/useLocale';

// 导入图片预览组件
import ImagePreviewer from './ImagePreviewer.vue';
import UploadListDefault from './UploadListDefault.vue';
import UploadListPictureCard from './UploadListPictureCard.vue';
import './uploader.scss';

import { ref, computed, nextTick, onBeforeUnmount } from 'vue';

// 使用 i18n composable
const { t, nbt } = useLocale();

// Props 定义
const props = defineProps({
  ...commonProps,
  maxConcurrentUploads: {
    type: Number,
    default: 3
  },
  useChunkedUpload: {
    type: Boolean,
    default: false
  },
  chunkSize: {
    type: Number,
    default: 5 * 1024 * 1024
  },
  chunkSizeThreshold: {
    type: Number,
    default: 10 * 1024 * 1024,
  },
  batchFileConcurrentUploads: {
    type: Number,
    default: 3
  },
  batchChunkConcurrentUploads: {
    type: Number,
    default: 5
  },
  fileInputAttrs: {
    type: Object,
    default () {
      return {};
    }
  },
  beforeUpload: {
    type: Function
  },
  beforeUploadChunk: {
    type: Function
  },
  beforeRemove: {
    type: Function
  },
  chunkUploadCompleted: {
    type: Function
  },
  fileChange: {
    type: Function
  },
  previewFile: {
    type: Function
  },
  requestHandler: {
    type: Function,
    required: true
  },
  respondHandler: {
    type: Function
  },
  fileIconExtend: {
    type: Object
  },
  timeRemainingFormatter: {
    type: Function
  },
  maxSize: {
    type: Number,
    default: null
  },
  limit: {
    type: Number,
    default: null
  },
  accept: {
    type: String,
    default: ''
  },
  multiple: {
    type: Boolean
  },
  drag: {
    type: Boolean
  },
  showUploadActionBar: {
    type: Boolean,
    default: true
  },
  listType: {
    type: String,
    default: 'default',
    validator: (value) => ['default', 'picture-card'].includes(value)
  },
  hideUploaderWhenExceedLimit: {
    type: Boolean,
    default: true
  },
  disabled: {
    type: Boolean,
  },
  showFileList: {
    type: Boolean,
    default: true
  },
  autoUpload: {
    type: Boolean
  },
  timeout: {
    type: Number,
    default: 6000 * 5
  },
  defaultFileList: {
    type: Array,
    default: () => [],
    validator: (value) => {
      if (!Array.isArray(value)) {
        console.warn("The value of the defaultFileList prop must be an array.");
        return false;
      }
      const flag = value.some((item, index) => {
        if (!item || typeof item !== 'object' || !item.id || !item.name) {
          console.warn(`The defaultFileList prop item at index ${index} must be an object that contains id, previewUrl and name properties.`);
          return true;
        }
        return false;
      });

      return !flag;
    }
  },
  statusMap: {
    type: Object,
  }
});

// Emits 定义
const emit = defineEmits([
  'file-added',
  'file-upload-progress',
  'file-upload-complete',
  'file-upload-error',
  'file-upload-cancelled',
  'file-upload-paused',
  'file-removed',
  'file-error'
]);

// Refs
const fileInput = ref(null);

// 响应式数据
const files = ref([]);
const isDragging = ref(false);
const fileUploadQueue = ref([]);
const chunkUploadQueue = ref([]);
const activeFileUploads = ref(0);
const activeChunkUploads = ref(0);
const cancelFunctions = ref(new Map());
const chunkCancelFunctions = ref(new Map());
const showPreview = ref(false);
const currentPreviewImageUrl = ref('');
const currentPreviewImageName = ref('');

// Computed
const fileList = computed(() => {
  const result = [];
  props.defaultFileList.forEach(item => {
    const name = item.name || 'unknown name file';
    result.push({
      ...item,
      name,
      file: item,
      size: 0,
      progress: 100,
      loaded: 100,
      fileIcon: getFileIcon(name, props.fileIconExtend),
      status: 'completed',
      source: 'defaultList'
    });
  });
  files.value.forEach(item => {
    result.push(item);
  });
  return result;
});

const needHideUploader = computed(() => {
  const { limit, hideUploaderWhenExceedLimit, listType } = props;
  const flag = hideUploaderWhenExceedLimit && limit && (limit > 0) && (files.value.length >= limit) && (listType === 'picture-card');
  return flag;
});

// Methods
const openFileDialog = () => {
  fileInput.value.click();
};

const onFileInputChange = (e) => {
  const filesList = e.target.files;
  handleFiles(filesList);
};

const handleFiles = async (filesList) => {
  const fileErrorEventName = 'file-error';
  const fileList = [...filesList];
  for (let i = 0; i < fileList.length; i++) {
    const file = fileList[i];
    const checkFileRes = checkFile(file, file.name);
    if (!checkFileRes.valid) {
      emit(fileErrorEventName, checkFileRes.errorInfo);
      if (checkFileRes.errorInfo.type === 'limit') {
        return;
      }
      continue;
    }

    const isDirectory = file.webkitRelativePath && file.webkitRelativePath.includes('/');
    const directory = isDirectory ? file.webkitRelativePath.split('/')[0] : '';

    let shouldAddFile = true;
    let outFileCheckPromise = Promise.resolve(true);
    if (isFunction(props.fileChange)) {
      try {
        const result = props.fileChange(file);
        if (result instanceof Promise) {
          outFileCheckPromise = result;
        } else {
          outFileCheckPromise = Promise.resolve(result !== false);
        }
      } catch (error) {
        console.warn('文件验证失败:', error);
        emit(fileErrorEventName, {
          type: 'error',
          file: file,
          error
        });
        outFileCheckPromise = Promise.resolve(false);
      }
    }

    shouldAddFile = await outFileCheckPromise;
    if (shouldAddFile) {
      let previewUrl = ''
      if (isFunction(props.previewFile)){
        previewUrl = await props.previewFile(file);
      } else {
        previewUrl = await generatePreviewUrl(file);
      }
      _addFile({
        file,
        name: file.name,
        directory,
        previewUrl
      });
    }
  }
};

const checkFile = (file, fileName) => {
  const { multiple, limit, maxSize, accept } = props;
  const result = {
    valid: true,
    errorInfo: null
  };
  if (multiple) {
    if (limit && limit > 0 && files.value.length >= limit) {
      result.errorInfo = {
        type: 'limit',
        message: `文件数量超过限制，最多允许上传 ${limit} 个文件`,
        file: file,
        limit: limit,
        currentCount: files.value.length,
      };
      result.valid = false;
      return result;
    }
  }
  if (maxSize && maxSize > 0 && file.size > maxSize) {
    result.errorInfo = {
      type: 'maxSize',
      message: `文件 "${file.name}" 大小(${formatFileSize(file.size)})超过限制，最大允许: ${formatFileSize(maxSize)}`,
      file: file,
      maxSize: maxSize,
      fileSize: file.size
    };
    result.valid = false;
    return result;
  }
  if (accept && !isFileTypeAccepted(file, fileName)) {
    result.errorInfo = {
      type: 'accept',
      message: `文件 "${file.name}" 的类型不被支持，仅支持 ${accept} 类型的文件`,
      file: file,
      accept: accept
    };
    result.valid = false;
    return result;
  }

  return result;
};

const isFileTypeAccepted = (file, fileName) => {
  if (!props.accept) {
    return true;
  }

  const acceptTypes = props.accept.split(',').map(type => type.trim());

  for (const acceptType of acceptTypes) {
    if (matchFileType(file, acceptType, fileName)) {
      return true;
    }
  }

  return false;
};

const matchFileType = (file, acceptType, fileName) => {
  if (acceptType.endsWith('/*')) {
    const mimeType = acceptType.slice(0, -2);
    return file.type.startsWith(mimeType);
  }

  if (file.type === acceptType) {
    return true;
  }

  if (acceptType.startsWith('.')) {
    const filename = (file.name || fileName).toLowerCase();

    if (filename.endsWith(acceptType.toLowerCase())) {
      return true;
    }
  }

  return false;
};

const addFile = (fileData) => {
  console.log('addFile, fileData', fileData);
  if (!fileData || typeof fileData !== 'object' || !fileData.name || !fileData.file) {
    throw new Error("addFile function needs a parameter with an object that contains 'name', 'type' and 'file' properties.");
  }
  let {
    file,
    name,
    type,
    previewUrl,
    status = 'pending',
    extendData
  } = fileData;
  let finalFile = null;
  const fileErrorEventName = 'file-error';
  const doAddFile = (previewUrl) => {
    const checkFileRes = checkFile(finalFile, name);
    if (!checkFileRes.valid) {
      emit(fileErrorEventName, checkFileRes.errorInfo);
      return;
    }

    const outFileCheckPromise = Promise.resolve(true);

    outFileCheckPromise.then((shouldAddFile) => {
      if (shouldAddFile) {
        _addFile({
          file: finalFile,
          name,
          size: finalFile.size,
          previewUrl,
          status,
          extendData
        });
      }
    });
  };
  if (typeof file === 'string') {
    if (file.startsWith('data:image/')) {
      finalFile = base64ToBlob(file);
      if (!previewUrl) {
        previewUrl = file;
      }
    } else {
      finalFile = new Blob([file], { type });
    }
  } else if ((file instanceof Blob) || (file instanceof File)) {
    finalFile = file;
    const filetype = file.type;
    if (!previewUrl && filetype && filetype.startsWith('image/')) {
      let previewUrlPrimise;
      if (isFunction(props.previewFile)){
        previewUrlPrimise = props.previewFile(file);
      } else {
        previewUrlPrimise = generatePreviewUrl(file);
      }
      previewUrlPrimise.then((previewUrl) => {
        doAddFile(previewUrl);
      });
      return;
    }
  }
  if (!finalFile) {
    throw new Error('The file is invalid. It can be Image base64 data, a File object, a Blob object, or a string, but must specify a MIME type.');
  }
  doAddFile(previewUrl);
};

const _addFile = (params) => {
  const {
    file,
    name,
    directory = '',
    previewUrl = null,
    status,
    extendData
  } = params;
  console.log('file', file);
  const fileId = generateFileId(file, name);
  const fileData = {
    id: fileId,
    file: file,
    name: name,
    size: file.size,
    directory: directory,
    previewUrl: previewUrl,
    progress: 0,
    loaded: 0,
    source: 'files',
    status: status || 'pending', // 'pending' | 'checking' | 'uploading' | 'completed' | 'error' | 'cancelled' | 'paused';
    speed: '0 B',
    remainingTime: '--',
    startTime: null,
    useChunked: props.useChunkedUpload && file.size > props.chunkSizeThreshold,
    chunks: Math.ceil(file.size / props.chunkSize),
    currentChunk: 0,
    uploadedChunks: 0,
    xhr: null,
    extendData,
    chunkQueue: [],
    activeChunks: 0,
    uploadedChunkSet: new Set(),
    lastUpdateTime: null,
    lastUploadedBytes: 0,
    chunkProgressMap: new Map(),
    speedSamples: [],
    lastSpeedUpdateTime: null,
    fileIcon: getFileIcon(name, props.fileIconExtend),
    setUploadedChunks: setUploadedChunks
  };

  if (!props.multiple) {
    files.value = [fileData];
    fileUploadQueue.value = [];
    cancelFunctions.value = new Map();
  } else {
    files.value.push(fileData);
  }

  emit('file-added', fileData);

  if (props.autoUpload) {
    nextTick(() => {
      uploadFile(fileId);
    });
  }
  return fileId;
};

const generateFileId = (file, fileName) => {
  const {
    lastModified = 0,
    size = 0,
    type = 'unknow',
    name = 'unknown',
  } = file;
  let id = simpleHash('file_' + lastModified + '-' + size + '-' + type + '-' + (name || fileName));
  const hasSame = files.value.some(fileData => fileData.id === id);
  if (hasSame) {
    id = simpleHash('file_' + lastModified + '-' + size + '-' + type + '-' + (name || fileName) + new Date().getTime());
  }
  return id;
};

const uploadFile = async (fileId) => {
  const fileData = getFileById(fileId);
  if (!fileData) return;

  const fileStatus = fileData.status;
  // 防止快速点击上传按钮会导致多个 XHR 同时上传同一文件，破坏状态管理
  if (fileStatus === 'uploading') {
    return;
  }
  if (['paused', 'cancelled', 'error'].includes(fileStatus)) {
    fileData.status = 'uploading';
    fileData.startTime = Date.now();
    fileData.lastUpdateTime = Date.now();
    fileData.lastUploadedBytes = fileData.loaded;
    fileData.speedSamples = [];
    fileData.lastSpeedUpdateTime = null;
    fileData.speed = '0 B';

    if (fileData.useChunked) {
      await uploadFileWithChunks(fileData);
    } else {
      await uploadSingleFileInner(fileData);
    }
  } else if (fileStatus === 'pending') {
    fileData.status = 'checking';

    try {
      fileData.status = 'uploading';
      fileData.startTime = Date.now();
      fileData.lastUpdateTime = Date.now();
      fileData.lastUploadedBytes = 0;
      fileData.speedSamples = [];
      fileData.lastSpeedUpdateTime = null;

      if (fileData.useChunked) {
        await uploadFileWithChunks(fileData);
      } else {
        await uploadSingleFileInner(fileData);
      }
    } catch (error) {
      if (error.message !== 'Upload cancelled') {
        fileData.status = 'error';
        emit('file-upload-error', { fileData, error: error.message });
      }
    }
  }
};

const resetFileState = (fileData) => {
  fileData.progress = (fileData.uploadedChunks / fileData.chunks) * 100;
  fileData.loaded = Math.floor((fileData.uploadedChunks / fileData.chunks) * fileData.size);
  fileData.speed = '0 B';
  fileData.remainingTime = '--';
  fileData.currentChunk = fileData.uploadedChunks;
  fileData.chunkQueue = [];
  fileData.activeChunks = 0;
  fileData.startTime = null;
  fileData.lastUpdateTime = null;
  fileData.lastUploadedBytes = fileData.loaded;
  fileData.chunkProgressMap.clear();
  fileData.speedSamples = [];
  fileData.lastSpeedUpdateTime = null;
};

const uploadSingleFileInner = async (fileData) => {
  fileUploadQueue.value.push(fileData.id);
  processFileUploadQueue();
};

const processFileUploadQueue = async () => {
  while (fileUploadQueue.value.length > 0 && activeFileUploads.value < props.batchFileConcurrentUploads) {
    const fileId = fileUploadQueue.value.shift();
    const fileData = getFileById(fileId);

    if (!fileData || fileData.status !== 'uploading') continue;

    activeFileUploads.value++;

    try {
      await uploadSingleFile({
        fileData: fileData,
        file: fileData.file,
        timeout: props.timeout,
        requestHandler: props.requestHandler,
        responseHandler: props.respondHandler,
        onProgress: (progress) => {
          fileData.progress = progress.progress;
          fileData.loaded = progress.loaded;
          fileData.speed = progress.speed;
          fileData.remainingTime = formatTimeInner(progress.remainingTime);
          emit('file-upload-progress', fileData);
        },
        onComplete: () => {
          fileData.status = 'completed';
          fileData.progress = 100;
          fileData.loaded = fileData.file.size;
          emit('file-upload-complete', fileData);
          cancelFunctions.value.delete(fileData.id);
        },
        onError: (error) => {
          console.log('onError', error)
          if (error.message !== 'Upload cancelled') {
            fileData.status = 'error';
            emit('file-upload-error', { fileData, error: error });
          }
          cancelFunctions.value.delete(fileData.id);
        },
        onBeforeUpload: props.beforeUpload,
        onCancel: (cancelFunc) => {
          cancelFunctions.value.set(fileData.id, cancelFunc);
        }
      });
    } catch (error) {
      console.error('文件上传失败:', error);
    } finally {
      activeFileUploads.value--;
      processFileUploadQueue();
    }
  }
};

const uploadFileWithChunks = async (fileData) => {
  let beforeUploadPromise = Promise.resolve();
  if (isFunction(props.beforeUpload)) {
    beforeUploadPromise = props.beforeUpload(fileData);
  }
  return beforeUploadPromise.then(() => {
    fileData.chunkQueue = buildChunkQueue(fileData);
    console.log('uploadFileWithChunks', [...fileData.chunkQueue], fileData.uploadedChunks, fileData.chunks);
    if (fileData.uploadedChunks >= fileData.chunks) {
      _onChunkUploadCompleted(fileData);
      return;
    }
    fileData.activeChunks = 0;
    fileData.status = 'uploading';
    processChunkUploadQueue(fileData);
  });
};

const buildChunkQueue = (fileData) => {
  const chunkQueue = [];
  for (let i = 0; i < fileData.chunks; i++) {
    if (!fileData.uploadedChunkSet.has(i)) {
      chunkQueue.push(i);
    }
  }
  return chunkQueue;
};

const processChunkUploadQueue = (fileData) => {
  console.log('processChunkUploadQueue 1111');
  if (fileData.status === 'paused' || fileData.status === 'cancelled') {
    return;
  }

  console.log('processChunkUploadQueue 2222', {...fileData});
  while (fileData.chunkQueue.length > 0 &&
  fileData.activeChunks < props.batchChunkConcurrentUploads &&
  fileData.status === 'uploading') {

    const chunkIndex = fileData.chunkQueue.shift();
    fileData.activeChunks++;
    activeChunkUploads.value++;

    uploadChunk(fileData, chunkIndex)
      .then(() => {
        fileData.uploadedChunks++;
        fileData.uploadedChunkSet.add(chunkIndex);
        fileData.currentChunk = chunkIndex;

        fileData.chunkProgressMap.delete(chunkIndex);

        updateFileProgress(fileData);

        if (fileData.uploadedChunks >= fileData.chunks) {
          _onChunkUploadCompleted(fileData);
        }
      })
      .catch(error => {
        console.error('上传分片失败，error', error);
        const message = error.message;
        if (['Upload cancelled', 'Upload paused'].includes(message)) {
          fileData.chunkQueue.unshift(chunkIndex);
        } else {
          fileData.chunkQueue.unshift(chunkIndex);
          fileData.status = 'error';
          emit('chunk-upload-error', { file: fileData, error: error });
          cancelFunctions.value.delete(fileData.id);
          chunkCancelFunctions.value.delete(fileData.id);
        }
      })
      .finally(() => {
        console.log('上传分片失败111111');
        fileData.activeChunks--;
        activeChunkUploads.value--;

        if (fileData.status === 'uploading') {
          processChunkUploadQueue(fileData);
        }
      });
  }
};

const _onChunkUploadCompleted = (fileData) => {
  fileData.loaded = fileData.size;
  fileData.speed = '0 B';
  fileData.remainingTime = '0';
  emit('file-upload-complete', fileData);
  cancelFunctions.value.delete(fileData.id);
  chunkCancelFunctions.value.delete(fileData.id);
  let promise = Promise.resolve(true);
  if (isFunction(props.chunkUploadCompleted)) {
    promise = props.chunkUploadCompleted(fileData);
    if (!isPromise(promise)) {
      promise = Promise.resolve(true);
    }
  }
  promise
    .then(() => {
      fileData.progress = 100;
      fileData.status = 'completed';
    })
    .catch(() => {
      fileData.progress = 100;
      fileData.status = 'error';
    });
};

const updateFileProgress = (fileData) => {
  const currentTime = Date.now();

  let totalUploadedBytes = 0;

  const completedBytes = fileData.uploadedChunks * props.chunkSize;

  let currentChunksBytes = 0;
  fileData.chunkProgressMap.forEach((progress, chunkIndex) => {
    const chunkStart = chunkIndex * props.chunkSize;
    const chunkEnd = Math.min(chunkStart + props.chunkSize, fileData.size);
    const chunkSize = chunkEnd - chunkStart;
    currentChunksBytes += progress * chunkSize;
  });

  totalUploadedBytes = completedBytes + currentChunksBytes;

  totalUploadedBytes = Math.min(totalUploadedBytes, fileData.size);

  const progress = (totalUploadedBytes / fileData.size) * 100;

  fileData.progress = progress;
  fileData.loaded = Math.floor(totalUploadedBytes);

  calculateSmoothSpeed(fileData, totalUploadedBytes, currentTime);

  emit('file-upload-progress', fileData);
};

const calculateSmoothSpeed = (fileData, currentBytes, currentTime) => {
  if (!fileData.lastSpeedUpdateTime) {
    fileData.lastSpeedUpdateTime = currentTime;
    fileData.lastUploadedBytes = currentBytes;
    return;
  }

  const timeDiff = (currentTime - fileData.lastSpeedUpdateTime) / 1000;

  if (timeDiff < 0.5) {
    return;
  }

  const bytesDiff = currentBytes - fileData.lastUploadedBytes;
  const instantSpeed = bytesDiff / timeDiff;

  fileData.speedSamples.push(instantSpeed);
  if (fileData.speedSamples.length > 5) {
    fileData.speedSamples.shift();
  }

  let totalWeight = 0;
  let weightedSum = 0;

  fileData.speedSamples.forEach((sample, index) => {
    const weight = index + 1;
    weightedSum += sample * weight;
    totalWeight += weight;
  });

  const averageSpeed = weightedSum / totalWeight;

  const remainingBytes = fileData.size - currentBytes;
  const remainingTime = averageSpeed > 0 ? remainingBytes / averageSpeed : 0;

  fileData.speed = formatSpeed(averageSpeed);
  fileData.remainingTime = formatTimeInner(remainingTime);

  fileData.lastSpeedUpdateTime = currentTime;
  fileData.lastUploadedBytes = currentBytes;
};

const formatTimeInner = (time) => {
  const result = formatTime(time);
  let text = result.text;
  if (isFunction(props.timeRemainingFormatter)) {
    text = props.timeRemainingFormatter(time);
  }
  return text;
};

const uploadChunk = (fileData, chunkIndex) => {
  return new Promise(async (resolve, reject) => {
    try {
      if (fileData.status !== 'uploading') {
        reject(new Error(`Upload ${fileData.status}`));
        return;
      }

      const start = chunkIndex * props.chunkSize;
      const end = Math.min(start + props.chunkSize, fileData.file.size);
      const chunk = fileData.file.slice(start, end);

      let beforeUploadChunkPromise = Promise.resolve();
      if (isFunction(props.beforeUploadChunk)) {
        beforeUploadChunkPromise = props.beforeUploadChunk({
          chunk,
          fileData,
          chunkIndex,
          chunkSize: props.chunkSize,
          chunkStart: start,
          chunkEnd: end,
        });
      }
      const beforeUploadChunkRes = await beforeUploadChunkPromise;
      if (beforeUploadChunkRes === false) {
        reject(errorMsgs.beforeChunkUploadRejected);
        return;
      }

      const requestHandlerRes = await invokeRequestHandler(props.requestHandler, {
        chunk,
        fileData,
        chunkIndex,
        chunkSize: props.chunkSize,
        chunkStart: start,
        chunkEnd: end,
        isUploadChunk: true,
        extraData: beforeUploadChunkRes
      });
      console.log('requestHandlerRes', requestHandlerRes)

      const {
        url,
        method,
        data,
        headers,
        timeout,
        withCredentials,
      } = requestHandlerRes;

      if (requestHandlerRes.code !== 0) {
        reject(requestHandlerRes);
        return;
      }

      let formData = new FormData();
      if (data instanceof FormData) {
        formData = data;
      } else {
        for (const key in data) {
          formData.append(key, data[key]);
        }
      }

      const xhr = new XMLHttpRequest();

      const cancelFunc = () => {
        if (xhr && xhr.readyState !== 4) {
          xhr.abort();
        }
        reject(new Error('Upload cancelled'));
      };

      if (!chunkCancelFunctions.value.has(fileData.id)) {
        chunkCancelFunctions.value.set(fileData.id, []);
      }
      chunkCancelFunctions.value.get(fileData.id).push(cancelFunc);

      xhr.upload.addEventListener('progress', (e) => {
        if (fileData.status !== 'uploading') return;

        if (e.lengthComputable) {
          const chunkProgress = e.loaded / e.total;
          fileData.chunkProgressMap.set(chunkIndex, chunkProgress);

          updateFileProgress(fileData);
        }
      });

      xhr.addEventListener('load', () => {
        const cancelFuncs = chunkCancelFunctions.value.get(fileData.id);
        if (cancelFuncs) {
          const index = cancelFuncs.indexOf(cancelFunc);
          if (index > -1) {
            cancelFuncs.splice(index, 1);
          }
        }

        if (xhr.status === 200) {
          if (isFunction(props.respondHandler)) {
            const responseHandlerRes = props.respondHandler({
              chunk,
              fileData,
              chunkIndex,
              chunkSize: props.chunkSize,
              chunkStart: start,
              chunkEnd: end,
              isUploadChunk: true,
              xhr,
              response: xhr.response
            });
            if (isPromise(responseHandlerRes)) {
              responseHandlerRes
                .then(() => {
                  resolve();
                })
                .catch((err) => {
                  const error = {
                    xhr,
                    error: err,
                    ...errorMsgs.responseHandlerRejected
                  };
                  reject(error);
                });
              return;
            }
          }
          resolve();
        } else {
          reject(new Error(xhr.statusText));
        }
      });

      xhr.addEventListener('error', () => {
        const cancelFuncs = chunkCancelFunctions.value.get(fileData.id);
        if (cancelFuncs) {
          const index = cancelFuncs.indexOf(cancelFunc);
          if (index > -1) {
            cancelFuncs.splice(index, 1);
          }
        }
        reject({
          xhr,
          code: xhr.status,
          message: 'Network error'
        });
      });

      xhr.open(method.toUpperCase(), url);

      if (headers && typeof headers === 'object') {
        for (const key in headers) {
          xhr.setRequestHeader(key, headers[key]);
        }
      }
      if (timeout && timeout > 0) {
        xhr.timeout = timeout;
      } else {
        const timeout2 = props.timeout;
        xhr.timeout = (timeout2 && timeout2 > 0) ? timeout2 : defaultTimeout;
      }
      xhr.withCredentials = withCredentials;

      xhr.send(formData);
    } catch (error) {
      reject(error);
    }
  });
};

const setUploadedChunks = (fileId, uploadedChunks) => {
  const fileData = getFileById(fileId);
  if (!fileData || !fileData.useChunked || !Array.isArray(uploadedChunks)) {
    return false;
  }
  uploadedChunks.forEach((chunk) => {
    const chunkIndex = parseInt(chunk);
    if (isNaN(chunkIndex)) {
      return;
    }
    fileData.uploadedChunks++;
    fileData.uploadedChunkSet.add(chunkIndex);
  });

  return true;
};

const getFileById = (fileId) => {
  return files.value.find(file => file.id === fileId);
};

const cancelUpload = (fileId) => {
  const fileData = getFileById(fileId);
  if (!fileData) return;

  fileData.status = 'cancelled';

  const chunkCancelFuncs = chunkCancelFunctions.value.get(fileId);
  if (chunkCancelFuncs) {
    chunkCancelFuncs.forEach(cancelFunc => {
      cancelFunc();
    });
    chunkCancelFunctions.value.delete(fileId);
  }

  const cancelFunc = cancelFunctions.value.get(fileId);
  if (cancelFunc) {
    cancelFunc();
    cancelFunctions.value.delete(fileId);
  }

  fileUploadQueue.value = fileUploadQueue.value.filter(id => id !== fileId);

  emit('file-upload-cancelled', fileData);
};

const cancelAll = () => {
  files.value.forEach(file => {
    if (file.status === 'uploading' || file.status === 'checking') {
      cancelUpload(file.id);
    }
  });

  fileUploadQueue.value = [];
  activeFileUploads.value = 0;
  activeChunkUploads.value = 0;
};

const pauseUpload = (fileId) => {
  const fileData = getFileById(fileId);
  if (!fileData || !fileData.useChunked) return;

  fileData.status = 'paused';

  const chunkCancelFuncs = chunkCancelFunctions.value.get(fileId);
  if (chunkCancelFuncs) {
    chunkCancelFuncs.forEach(cancelFunc => {
      cancelFunc();
    });
    chunkCancelFunctions.value.delete(fileId);
  }

  const mainCancelFunc = cancelFunctions.value.get(fileId);
  if (mainCancelFunc) {
    mainCancelFunc();
    cancelFunctions.value.delete(fileId);
  }

  emit('file-upload-paused', fileData);
};

const pauseAll = () => {
  files.value.forEach(file => {
    if (file.useChunked && (file.status === 'uploading' || file.status === 'checking')) {
      pauseUpload(file.id);
    }
  });
};

const removeFile = (fileId) => {
  const fileIndex = fileList.value.findIndex(file => file.id === fileId);
  console.log('removeFile1', fileIndex);
  if (fileIndex !== -1) {
    const file = fileList.value[fileIndex];
    const isDefaultFile = file.source === 'defaultList';
    console.log('removeFile2', file);
    const doRemoveFile = () => {
      const status = file.status;
      const previewUrl = file.previewUrl;

      if (!isDefaultFile) {
        const index = files.value.findIndex(file => file.id === fileId);
        if (status === 'uploading' || status === 'checking') {
          cancelUpload(fileId);
        }
        files.value.splice(index, 1);
        if (files.value.length === 0) {
          nextTick(() => {
            fileInput.value.value = '';
          });
        }
        cancelFunctions.value.delete(fileId);
        chunkCancelFunctions.value.delete(fileId);
      }

      emit('file-removed', file);
      // if (!isDefaultFile) {
        // 无论文件来源如何都应释放 blob URL
        if (previewUrl && previewUrl.startsWith('blob:')) {
          URL.revokeObjectURL(previewUrl);
        }
      // }
    }

    if (isFunction(props.beforeRemove)) {
      const res = props.beforeRemove(file, !isDefaultFile ? files.value : props.defaultFileList);
      if (res === false) {
        return;
      }
      if (isPromise(res)) {
        res.then(() => {
          doRemoveFile();
        });
      }
    } else {
      doRemoveFile();
    }
  }
};

const uploadAll = () => {
  files.value.forEach(file => {
    if (file.status === 'pending' || file.status === 'paused' || file.status === 'cancelled' || file.status === 'error') {
      uploadFile(file.id);
    }
  });
};

const removeAll = () => {
  files.value.forEach(file => {
    if (file.status === 'uploading' || file.status === 'checking') {
      cancelUpload(file.id);
    }
  });
  let filesList = files.value;
  files.value = [];
  cancelFunctions.value.clear();
  chunkCancelFunctions.value.clear();
  fileUploadQueue.value = [];
  activeFileUploads.value = 0;
  activeChunkUploads.value = 0;
  nextTick(() => {
    fileInput.value.value = '';
  });
  filesList.forEach(file => {
    const previewUrl = file.previewUrl;
    if (previewUrl && previewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(previewUrl);
    }
  });
  filesList = null;
};

const handleDrop = (e) => {
  if (!props.drag) {
    return;
  }
  e.preventDefault();
  isDragging.value = false;

  const filesList = e.dataTransfer.files;
  handleFiles(filesList);
};

const handleDragOver = (e) => {
  if (!props.drag) {
    return;
  }
  e.preventDefault();
  isDragging.value = true;
};

const handleDragLeave = (e) => {
  if (!props.drag) {
    return;
  }
  e.preventDefault();
  isDragging.value = false;
};

const getStatusText = (status) => {
  const statusMap = {
    pending: nbt('nbUploader.statusMap.pending'),
    checking: nbt('nbUploader.statusMap.checking'),
    uploading: nbt('nbUploader.statusMap.uploading'),
    completed: nbt('nbUploader.statusMap.completed'),
    error: nbt('nbUploader.statusMap.error'),
    cancelled: nbt('nbUploader.statusMap.cancelled'),
    paused: nbt('nbUploader.statusMap.paused')
  };
  const statusMapProps = props.statusMap || {};

  return statusMapProps[status] || statusMap[status] || status;
};

const getStatusClass = (status) => {
  const classMap = {
    pending: 'status-pending',
    checking: 'status-checking',
    uploading: 'status-uploading',
    completed: 'status-completed',
    error: 'status-error',
    cancelled: 'status-paused',
    paused: 'status-paused'
  };

  return classMap[status] || '';
};

const previewImage = (fileData) => {
  console.log('previewImage', fileData, isImageFile(fileData.file));
  const isImgFile = isImageFile(fileData.file);
  const previewUrl = fileData.previewUrl || '';
  const name = fileData.name;
  const previewUrlIsBase64Img = previewUrl.startsWith('data:image') && previewUrl.includes('base64,');
  const isImg = ['png', 'jpg', 'jpeg', 'webp', 'bmp', 'tif', 'gif', 'svg', 'ico'].some(fileSuffix => {
    const flag = name.endsWith(fileSuffix);
    if (flag) {
      return true;
    }
    return previewUrl.endsWith(fileSuffix);
  });
  if (!isImgFile && !previewUrlIsBase64Img && !isImg) {
    currentPreviewImageUrl.value = '';
    return;
  }
  const imageUrl = previewUrl;
  currentPreviewImageUrl.value = imageUrl;
  currentPreviewImageName.value = fileData.name || nbt('previewImg');
  showPreview.value = true;
};

const closePreview = () => {
  showPreview.value = false;
  currentPreviewImageUrl.value = '';
  currentPreviewImageName.value = '';
};

// Lifecycle hooks
onBeforeUnmount(() => {
  files.value.forEach(file => {
    const previewUrl = file.previewUrl;
    if (previewUrl && previewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(previewUrl);
    }
  })
});

// Expose methods for template refs
defineExpose({
  addFile,
  uploadFile,
  cancelUpload,
  pauseUpload,
  removeFile,
  uploadAll,
  removeAll,
  cancelAll,
  pauseAll
});
</script>
