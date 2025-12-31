const e=`<template>\r
  <FileUploader\r
    :request-handler="requestHandler"\r
    :respond-handler="respondHandler"\r
    @file-added="onFileAdded">\r
    <template #file-list-upload-btn="{file}">\r
      <span>上传 <small>({{ file.name }})</small></span>\r
    </template>\r
    <template #file-list-remove-btn>\r
      <span>删除</span>\r
    </template>\r
  </FileUploader>\r
</template>\r
\r
<script setup>\r
import FileUploader from '@/components/uploader/FileUploader.vue'\r
\r
const onFileAdded = (file) => {\r
  console.log('文件添加:', file);\r
};\r
\r
const requestHandler = (fileData) => {\r
  console.log('requestHandler', fileData);\r
  const { file, isUploadChunk, name } = fileData;\r
\r
  if (!isUploadChunk) {\r
    return {\r
      url: 'http://localhost:3001/upload',\r
      method: 'POST',\r
      data: {\r
        file: file,\r
        name\r
      }\r
    };\r
  }\r
};\r
\r
const respondHandler = (fileData) => {\r
  console.log('respondHandler', fileData);\r
};\r
<\/script>\r
`;export{e as default};
