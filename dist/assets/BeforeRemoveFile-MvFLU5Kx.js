const r=`<template>\r
  <FileUploader\r
    :request-handler="requestHandler"\r
    :respond-handler="respondHandler"\r
    :before-remove="onBeroreRemoveFile"\r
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
const onBeroreRemoveFile = (fileData) => {\r
  return new Promise(function (resolve, reject) {\r
    const res = window.confirm(\`确定要移除"\${fileData.name}"文件吗？\`);\r
    return res ? resolve() : reject(res);\r
  });\r
};\r
\r
/**\r
 * 请求处理器\r
 * @param fileData\r
 */\r
const requestHandler = (fileData) => {\r
  console.log('requestHandler', fileData);\r
  const { file, isUploadChunk, name } = fileData;\r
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
};\r
\r
/**\r
 *  请求响应处理器\r
 * @param fileData\r
 */\r
const respondHandler = (fileData) => {\r
  console.log('respondHandler', fileData);\r
};\r
<\/script>\r
`;export{r as default};
