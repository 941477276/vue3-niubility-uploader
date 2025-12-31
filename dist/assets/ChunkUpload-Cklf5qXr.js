const n=`<template>\r
  <div>\r
    <div class="upload-options">\r
      <div class="option-group">\r
        <label class="option-label">每批上传文件数:</label>\r
        <input\r
          type="number"\r
          v-model.number="batchFileCount"\r
          min="1"\r
          max="10"\r
          class="batch-input">\r
      </div>\r
      <div class="option-group">\r
        <label class="option-label">单个文件分片上传并发数:</label>\r
        <input\r
          type="number"\r
          v-model.number="batchChunkCount"\r
          min="1"\r
          max="20"\r
          class="batch-input">\r
      </div>\r
      <div class="option-group">\r
        <label class="option-label">单个分片大小(M):</label>\r
        <input\r
          type="number"\r
          v-model.number="batchChunkSize"\r
          min="1"\r
          class="batch-input">\r
      </div>\r
    </div>\r
\r
    <FileUploader\r
      :before-upload="onBeforeUpload"\r
      :before-upload-chunk="onBeforeUploadChunk"\r
      :chunk-size="batchChunkSize * 1024 * 1024"\r
      :batch-file-concurrent-uploads="batchFileCount"\r
      :batch-chunk-concurrent-uploads="batchChunkCount"\r
      :request-handler="requestHandler"\r
      use-chunked-upload\r
      multiple\r
      @file-added="onFileAdded"\r
      @file-upload-complete="onFileComplete"></FileUploader>\r
  </div>\r
</template>\r
\r
<script setup>\r
import { ref } from 'vue';\r
import FileUploader from '@/components/uploader/FileUploader.vue'\r
\r
const batchFileCount = ref(3);\r
const batchChunkCount = ref(5);\r
const batchChunkSize = ref(3);\r
\r
const onFileAdded = (file) => {\r
  console.log('文件添加:', file);\r
};\r
\r
const requestHandler = (fileData) => {\r
  console.log('requestHandler', fileData);\r
  const { file, isUploadChunk, chunk, name, fileData: chunkFileData } = fileData;\r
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
  const formData = new FormData();\r
  formData.append('file', chunk);\r
  formData.append('fileName', chunkFileData.file.name);\r
  formData.append('uploadId', chunkFileData.id);\r
  formData.append('chunkIndex', chunkData.currentChunk);\r
  formData.append('totalChunks', chunkFileData.chunks);\r
  formData.append('chunkMd5', fileData.extraData.chunkMd5);\r
  return {\r
    url: 'http://localhost:3001/upload/chunk',\r
    method: 'POST',\r
    data: formData\r
  };\r
};\r
\r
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
const onFileComplete = (fileData) => {\r
  console.log('文件上传完成:', fileData);\r
  return new Promise((resolve, reject) => {\r
    if (fileData.useChunked) {\r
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
<\/script>\r
\r
<style lang="scss" scoped>\r
/* 上传选项布局调整 */\r
.upload-options {\r
  display: flex;\r
  gap: 20px;\r
  padding: 20px 15px;\r
  border-top: 1px solid #eee;\r
  border-bottom: 1px solid #eee;\r
  margin: 20px 0;\r
  flex-wrap: wrap;\r
  align-items: center;\r
}\r
\r
.option-group {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
}\r
\r
.option-label {\r
  font-size: 14px;\r
  color: #555;\r
  white-space: nowrap;\r
}\r
</style>\r
`;export{n as default};
