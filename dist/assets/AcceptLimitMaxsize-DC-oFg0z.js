const r=`<template>\r
  <FileUploader\r
    :request-handler="requestHandler"\r
    :respond-handler="respondHandler"\r
    :limit="3"\r
    :max-size="1024*1024*5"\r
    multiple\r
    drag\r
    accept="image/*,.txt,.tar.gz,.exe,.js,.mp4"\r
    @file-added="onFileAdded"\r
    @file-error="onFileExceed"></FileUploader>\r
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
 * 文件校验出错\r
 * @param errorInfo\r
 */\r
const onFileExceed = (errorInfo) => {\r
  console.log('文件校验出错', errorInfo);\r
  alert(errorInfo.message);\r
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
