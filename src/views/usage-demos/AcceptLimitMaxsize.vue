<template>
  <FileUploader
    :request-handler="requestHandler"
    :respond-handler="respondHandler"
    :limit="3"
    :max-size="1024*1024*5"
    multiple
    drag
    accept="image/*,.txt,.tar.gz,.exe,.js,.mp4"
    @file-added="onFileAdded"
    @file-error="onFileExceed"></FileUploader>
</template>

<script setup>
import FileUploader from '@/components/uploader/FileUploader.vue'

const onFileAdded = (file) => {
  console.log('文件添加:', file);
};

/**
 * 文件校验出错
 * @param errorInfo
 */
const onFileExceed = (errorInfo) => {
  console.log('文件校验出错', errorInfo);
  alert(errorInfo.message);
};

/**
 * 请求处理器
 * @param fileData
 */
const requestHandler = (fileData) => {
  console.log('requestHandler', fileData);
  const { file, isUploadChunk, name } = fileData;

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
 *  请求响应处理器
 * @param fileData
 */
const respondHandler = (fileData) => {
  console.log('respondHandler', fileData);
};
</script>
