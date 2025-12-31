const r=`<template>\r
  <FileUploader\r
    :chunk-size="2 * 1024 * 1024"\r
    :max-concurrent-uploads="3"\r
    :request-handler="requestHandler"\r
    drag\r
    :show-file-list="false"\r
    :show-upload-action-bar="false"\r
    accept="image/*"\r
    @file-added="onFileAdded">\r
    <template #default="{files}">\r
      <div v-if="files.length > 0">\r
        <img :src="files[0].previewUrl" style="width: 120px;height: 120px;object-fit: contain;" alt="">\r
      </div>\r
\r
      <div v-else class="upload-icon">\r
        <svg width="1em" height="1em" fill="currentColor" viewBox="0 0 1024 1024">\r
          <path\r
            d="M544.768 856.064V659.456h131.072L512 462.848 348.16 659.456h131.072v196.608H315.392v-2.048l-16.384 2.048c-69.632-2.048-127.488-26.112-173.568-72.192S55.296 679.936 53.248 610.304c1.364992-64.171008 22.356992-118.612992 62.976-163.328S208.555008 375.808 271.36 367.616c12.288-59.392 40.448-107.179008 84.48-143.36s96.084992-54.955008 156.16-56.32c60.075008 1.364992 112.128 20.139008 156.16 56.32S740.352 308.224 752.64 367.616c62.804992 8.192 114.516992 34.644992 155.136 79.36S969.387008 546.132992 970.752 610.304c-2.048 69.632-26.112 127.488-72.192 173.568S794.624 854.016 724.992 856.064l-16.384-2.048v2.048H544.768z"></path>\r
        </svg>\r
      </div>\r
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
/**\r
 * 请求处理器\r
 * @param fileData\r
 */\r
const requestHandler = (fileData) => {\r
  console.log('requestHandler', fileData);\r
  const {\r
    file,\r
    isUploadChunk,\r
    name\r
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
