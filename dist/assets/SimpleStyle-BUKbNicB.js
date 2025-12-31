const n=`<template>\r
  <FileUploader\r
    :request-handler="requestHandler"\r
    :respond-handler="respondHandler"\r
    simple-file-item\r
    multiple\r
    @file-added="onFileAdded"></FileUploader>\r
</template>\r
\r
<script setup>\r
import FileUploader from '@/components/uploader/FileUploader.vue'\r
\r
const onFileAdded = (file) => {\r
  console.log('文件添加:', file);\r
};\r
\r
/**\r
 * 请求处理器\r
 * @param fileData\r
 */\r
const requestHandler = (fileData) => {\r
  console.log('requestHandler', fileData);\r
  const {\r
    file,\r
    isUploadChunk,\r
    chunk,\r
    // id,\r
    chunkIndex,\r
    name,\r
    fileData: chunkFileData\r
  } = fileData;\r
\r
  if (!isUploadChunk) { // 上传单个文件\r
    return {\r
      url: 'http://localhost:3001/upload',\r
      method: 'POST',\r
      data: {\r
        file: file,\r
        name\r
      }\r
    };\r
  }\r
  const formData = new FormData();\r
  formData.append('file', chunk);\r
  formData.append('fileName', chunkFileData.file.name);\r
  formData.append('uploadId', chunkFileData.id);\r
  formData.append('chunkIndex', chunkIndex);\r
  formData.append('totalChunks', chunkFileData.chunks);\r
  formData.append('chunkMd5', fileData.extraData.chunkMd5);\r
  return { // 上传分片文件\r
    url: 'http://localhost:3001/upload/chunk',\r
    method: 'POST',\r
    data: formData\r
  }\r
};\r
\r
/**\r
 *  请求响应处理器\r
 * @param fileData\r
 * @returns {Promise<never>}\r
 */\r
const respondHandler = (fileData) => {\r
  console.log('respondHandler', fileData);\r
};\r
<\/script>\r
`;export{n as default};
