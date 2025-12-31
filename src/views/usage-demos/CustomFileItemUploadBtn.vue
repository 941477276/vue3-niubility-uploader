<template>
  <FileUploader
    :request-handler="requestHandler"
    :respond-handler="respondHandler"
    @file-added="onFileAdded">
    <template #file-list-upload-btn="{file}">
      <span>上传 <small>({{ file.name }})</small></span>
    </template>
    <template #file-list-remove-btn>
      <span>删除</span>
    </template>
  </FileUploader>
</template>

<script setup>
import FileUploader from '@/components/uploader/FileUploader.vue'

const onFileAdded = (file) => {
  console.log('文件添加:', file);
};

const requestHandler = (fileData) => {
  console.log('requestHandler', fileData);
  const { file, isUploadChunk, name } = fileData;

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
};

const respondHandler = (fileData) => {
  console.log('respondHandler', fileData);
};
</script>
