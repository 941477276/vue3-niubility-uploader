<template>
  <div>
    <div class="upload-options">
      <div class="option-group">
        <label class="option-label">每批上传文件数:</label>
        <input
          type="number"
          v-model.number="batchFileCount"
          min="1"
          max="10"
          class="batch-input">
      </div>
      <div class="option-group">
        <label class="option-label">单个文件分片上传并发数:</label>
        <input
          type="number"
          v-model.number="batchChunkCount"
          min="1"
          max="20"
          class="batch-input">
      </div>
      <div class="option-group">
        <label class="option-label">单个分片大小(M):</label>
        <input
          type="number"
          v-model.number="batchChunkSize"
          min="1"
          class="batch-input">
      </div>
    </div>

    <FileUploader
      :before-upload="onBeforeUpload"
      :before-upload-chunk="onBeforeUploadChunk"
      :chunk-size="batchChunkSize * 1024 * 1024"
      :batch-file-concurrent-uploads="batchFileCount"
      :batch-chunk-concurrent-uploads="batchChunkCount"
      :request-handler="requestHandler"
      use-chunked-upload
      multiple
      @file-added="onFileAdded"
      @file-upload-complete="onFileComplete"></FileUploader>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import FileUploader from '@/components/uploader/FileUploader.vue'

const batchFileCount = ref(3);
const batchChunkCount = ref(5);
const batchChunkSize = ref(3);

const onFileAdded = (file) => {
  console.log('文件添加:', file);
};

const requestHandler = (fileData) => {
  console.log('requestHandler', fileData);
  const { file, isUploadChunk, chunk, name, fileData: chunkFileData } = fileData;

  if (!isUploadChunk) {
    return {
      url: 'http://localhost:3001/upload',
      method: 'POST',
      data: {
        file: file,
        name
      }
    };
  }
  const formData = new FormData();
  formData.append('file', chunk);
  formData.append('fileName', chunkFileData.file.name);
  formData.append('uploadId', chunkFileData.id);
  formData.append('chunkIndex', chunkData.currentChunk);
  formData.append('totalChunks', chunkFileData.chunks);
  formData.append('chunkMd5', fileData.extraData.chunkMd5);
  return {
    url: 'http://localhost:3001/upload/chunk',
    method: 'POST',
    data: formData
  };
};

const respondHandler = (fileData) => {
  console.log('respondHandler', fileData);
};

const onBeforeUpload = (fileData) => {
  if (!fileData.useChunked) {
    return Promise.resolve();
  }

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    const data = {
      uploadId: fileData.id,
      fileName: fileData.file.name,
      fileSize: fileData.file.size,
      fileType: fileData.file.type,
    };

    xhr.open('POST', 'http://localhost:3001/upload/init');
    xhr.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
    xhr.addEventListener('load', () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const response = JSON.parse(xhr.responseText);
          resolve(response);
        } catch (e) {
          reject(new Error('Invalid response from server'));
        }
      } else {
        reject(new Error(`HTTP ${xhr.status}: ${xhr.statusText}`));
      }
    });
    xhr.addEventListener('error', () => {
      reject(new Error('Network error occurred during upload initialization'));
    });
    xhr.send(JSON.stringify(data));
  });
};

const onBeforeUploadChunk = (chunkData) => {
  console.log('chunkData', chunkData);
  return new Promise((resolve) => {
    setTimeout(function () {
      resolve({
        chunkMd5: 'chunk_' + new Date().getTime()
      })
    }, 1000)
  })
};

const onFileComplete = (fileData) => {
  console.log('文件上传完成:', fileData);
  return new Promise((resolve, reject) => {
    if (fileData.useChunked) {
      const xhr = new XMLHttpRequest();
      const data = {
        uploadId: fileData.id,
        fileName: fileData.file.name,
        fileSize: fileData.file.size,
      };

      xhr.addEventListener('load', () => {
        if (xhr.status === 200) {
          resolve();
        } else {
          reject(new Error(xhr.statusText));
        }
      });

      xhr.addEventListener('error', () => {
        reject({
          xhr,
          code: xhr.status,
          message: 'Network error'
        });
      });

      xhr.open('POST', 'http://localhost:3001/upload/finalize');
      xhr.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
      xhr.send(JSON.stringify(data));
    } else {
      resolve();
    }
  });
};
</script>

<style lang="scss" scoped>
/* 上传选项布局调整 */
.upload-options {
  display: flex;
  gap: 20px;
  padding: 20px 15px;
  border-top: 1px solid #eee;
  border-bottom: 1px solid #eee;
  margin: 20px 0;
  flex-wrap: wrap;
  align-items: center;
}

.option-group {
  display: flex;
  align-items: center;
  gap: 8px;
}

.option-label {
  font-size: 14px;
  color: #555;
  white-space: nowrap;
}
</style>
