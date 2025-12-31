<template>
  <FileUploader
    :request-handler="requestHandler"
    :respond-handler="respondHandler"
    @file-added="onFileAdded"></FileUploader>
</template>

<script setup>
import FileUploader from '@/components/uploader/FileUploader.vue'

const onFileAdded = (file) => {
  console.log('文件添加:', file);
};

/**
 * 请求处理器
 * @param fileData
 */
const requestHandler = (fileData) => {
  console.log('requestHandler', fileData);
  const {
    file,
    isUploadChunk,
    chunk,
    name
  } = fileData;

  if (!isUploadChunk) { // 上传单个文件
    return {
      url: 'http://localhost:3001/upload',
      method: 'POST',
      data: {
        file: file,
        name
      }
    };
  }
};

/**
 *  响应处理器
 * @param fileData
 */
const respondHandler = (fileData) => {
  console.log('respondHandler', fileData);
};
</script>
