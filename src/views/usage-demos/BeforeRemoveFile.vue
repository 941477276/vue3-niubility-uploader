<template>
  <FileUploader
    :request-handler="requestHandler"
    :respond-handler="respondHandler"
    :before-remove="onBeroreRemoveFile"
    @file-added="onFileAdded"></FileUploader>
</template>

<script setup>
import FileUploader from '@/components/uploader/FileUploader.vue'

const onFileAdded = (file) => {
  console.log('文件添加:', file);
};

const onBeroreRemoveFile = (fileData) => {
  return new Promise(function (resolve, reject) {
    const res = window.confirm(`确定要移除"${fileData.name}"文件吗？`);
    return res ? resolve() : reject(res);
  });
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
