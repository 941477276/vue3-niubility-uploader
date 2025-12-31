const r=`<template>\r
  <div>\r
    <FileUploader\r
      :before-upload="onBeforeUpload2"\r
      :request-handler="requestHandler"\r
      :chunk-upload-completed="onChunkUploadCompleted"\r
      :chunk-size="1024 * 100"\r
      :batch-chunk-concurrent-uploads="3"\r
      :chunk-size-threshold="1024*1024"\r
      :before-upload-chunk="onBeforeUploadChunk"\r
      use-chunked-upload\r
      multiple>\r
    </FileUploader>\r
  </div>\r
</template>\r
\r
<script setup>\r
import { ref } from 'vue';\r
import FileUploader from '@/components/uploader/FileUploader.vue'\r
\r
const uploadedChunkIndexes = ref('0,3,4,7,10,11,12,15');\r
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
const onFileComplete = (fileData) => {\r
  console.log('文件上传完成:', fileData);\r
  return new Promise((resolve, reject) => {\r
    if (fileData.useChunked) {\r
      // 分片上传完成后的处理\r
      const xhr = new XMLHttpRequest();\r
      const data = {\r
        uploadId: fileData.id,\r
        fileName: fileData.file.name,\r
        fileSize: fileData.file.size,\r
      };\r
\r
      xhr.addEventListener('load', () => {\r
        if (xhr.status === 200) {\r
          resolve();\r
        } else {\r
          reject(new Error(xhr.statusText));\r
        }\r
      });\r
\r
      xhr.addEventListener('error', () => {\r
        reject({\r
          xhr,\r
          code: xhr.status,\r
          message: 'Network error'\r
        });\r
      });\r
\r
      xhr.open('POST', 'http://localhost:3001/upload/finalize');\r
      xhr.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');\r
      xhr.send(JSON.stringify(data));\r
    } else {\r
      resolve();\r
    }\r
  });\r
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
const onBeforeUpload2 = (fileData) => {\r
  if (!fileData.useChunked) {\r
    return Promise.resolve();\r
  }\r
\r
  return new Promise((resolve, reject) => {\r
    let uploadedChunkIndexesArr = [];\r
    const uploadedChunkIndexesStr = uploadedChunkIndexes.value;\r
    if (uploadedChunkIndexesStr) {\r
      uploadedChunkIndexesArr = uploadedChunkIndexesStr.split(',').map(item => {\r
        return parseInt(item);\r
      }).filter(item => !isNaN(item));\r
    }\r
\r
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
          // 设置已上传的分片索引，组件在上传分片时会跳过这些已上传的分片\r
          fileData.setUploadedChunks(fileData.id, uploadedChunkIndexesArr);\r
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
\r
const onBeforeUploadChunk = (chunkData) => {\r
  console.log('chunkData', chunkData);\r
  return new Promise((resolve) => {\r
    setTimeout(function () {\r
      resolve({\r
        chunkMd5: 'chunk_' + new Date().getTime()\r
      })\r
    }, 1000)\r
  })\r
};\r
\r
// 分片全部上传完成事件\r
const onChunkUploadCompleted = (fileData) => {\r
  console.log('分片全部上传完成', fileData.name);\r
  return onFileComplete(fileData);\r
};\r
<\/script>\r
`;export{r as default};
