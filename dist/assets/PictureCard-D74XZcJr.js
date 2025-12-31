const r=`<template>\r
  <FileUploader\r
    :max-concurrent-uploads="3"\r
    :before-upload="onBeforeUpload"\r
    :request-handler="requestHandler"\r
    drag\r
    list-type="picture-card"\r
    :limit="3"\r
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
  formData.append('chunkIndex', chunkFileData.currentChunk);\r
  formData.append('totalChunks', chunkFileData.chunks);\r
  formData.append('chunkMd5', fileData.extraData.chunkMd5);\r
  return { // 上传分片文件\r
    url: 'http://localhost:3001/upload/chunk',\r
    method: 'POST',\r
    data: formData\r
  };\r
};\r
\r
/**\r
 *  请求响应处理器\r
 * @param fileData\r
 */\r
const respondHandler = (fileData) => {\r
  console.log('respondHandler', fileData);\r
};\r
\r
const onBeforeUpload = (fileData) => {\r
  if (!fileData.useChunked) {\r
    return Promise.resolve();\r
  }\r
\r
  return new Promise((resolve, reject) => {\r
    const xhr = new XMLHttpRequest();\r
    const data = {\r
      uploadId: fileData.id,\r
      fileName: fileData.file.name,\r
      fileSize: fileData.file.size,\r
      fileType: fileData.file.type,\r
    };\r
\r
    xhr.open('POST', 'http://localhost:3001/upload/init');\r
    xhr.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');\r
    xhr.addEventListener('load', () => {\r
      if (xhr.status >= 200 && xhr.status < 300) {\r
        try {\r
          const response = JSON.parse(xhr.responseText);\r
          resolve(response);\r
        } catch (e) {\r
          reject(new Error('Invalid response from server'));\r
        }\r
      } else {\r
        reject(new Error(\`HTTP \${xhr.status}: \${xhr.statusText}\`));\r
      }\r
    });\r
    xhr.addEventListener('error', () => {\r
      reject(new Error('Network error occurred during upload initialization'));\r
    });\r
    xhr.send(JSON.stringify(data));\r
  });\r
};\r
<\/script>\r
`;export{r as default};
