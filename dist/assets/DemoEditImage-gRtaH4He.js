const r=`<template>\r
<div class="demo-edit-image">\r
    <FileUploader\r
      ref="uploaderRef"\r
      :before-remove="onBeroreRemoveFile"\r
      :request-handler="requestHandler"\r
      :file-change="onFileChange"\r
      accept="image/*"\r
      multiple\r
      @file-added="onFileAdded"\r
      @file-upload-error="onFileError">\r
    </FileUploader>\r
\r
    <dialog class="image-edit-dialog" ref="modalDialogRef">\r
      <div class="dialog-header">\r
        <h2 style="margin: 0;">模态对话框</h2>\r
      </div>\r
      <div class="dialog-content">\r
        <VueCropper\r
          class="vue-cropper"\r
          v-if="showvueCropper"\r
          ref="cropperRef"\r
          :src="cropperImgSrc"\r
          preview=".cropper-preview">\r
        </VueCropper>\r
\r
        <div class="img-operate-area">\r
          <dl>\r
            <dt>预览</dt>\r
            <dd>\r
              <div class="cropper-preview">\r
                <img :src="cropperImgSrc" alt="预览">\r
              </div>\r
            </dd>\r
          </dl>\r
          <button @click.prevent="cropperRotate(-1)">逆时针旋转(-1d)</button>\r
          <button @click.prevent="cropperRotate(1)">顺时针旋转(+1d)</button>\r
          <button @click.prevent="cropperFlipX">水平翻转</button>\r
          <button @click.prevent="cropperFlipY">垂直翻转</button>\r
          <button @click="cropperReset">重置</button>\r
        </div>\r
      </div>\r
      <div class="dialog-footer">\r
        <button class="close-btn" :disabled="loading" @click="dialogCancel">取消</button>\r
        <button :disabled="loading" @click="dialogConfirm">{{ loading ? '正在操作中...' : '确定' }}</button>\r
      </div>\r
    </dialog>\r
</div>\r
</template>\r
\r
<script setup>\r
import { ref, nextTick } from 'vue';\r
import VueCropper from 'vue-cropperjs';\r
import 'cropperjs/dist/cropper.css';\r
import FileUploader from '@/components/uploader/FileUploader.vue';\r
\r
// Template refs\r
const uploaderRef = ref(null);\r
const modalDialogRef = ref(null);\r
const cropperRef = ref(null);\r
\r
// Reactive state\r
const showvueCropper = ref(false);\r
const loading = ref(true);\r
const cropperImgSrc = ref('');\r
const cropperPreview = ref('');\r
const cropperRotateDeg = ref(0);\r
const flipXDir = ref(1);\r
const flipYDir = ref(1);\r
const dialogFile = ref(null);\r
const dialogImgPreviewUrl = ref('');\r
\r
// Helper function - generate preview URL\r
const generatePreviewUrl = function (file) {\r
  return new Promise((resolve, reject) => {\r
    if (!file || !file.type || !file.type.startsWith('image/')) {\r
      reject(new Error('file is not a image!'));\r
      return;\r
    }\r
\r
    const reader = new FileReader();\r
    reader.onload = (e) => {\r
      resolve(e.target.result);\r
    };\r
    reader.readAsDataURL(file);\r
  });\r
};\r
\r
const onFileChange = (file) => {\r
  console.log('onFileChange', file);\r
  nextTick(() => {\r
    // 显示图片编辑弹窗\r
    showImageEditorDialog(file);\r
  });\r
  // 选择文件时不自定加入文件列表，后面手动加入\r
  return false;\r
};\r
\r
const onFileAdded = (file) => {\r
  console.log('文件添加:', file);\r
};\r
\r
const onFileError = (error) => {\r
  console.error('上传错误:', error);\r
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
 * @returns {Promise<never>}\r
 */\r
const respondHandler = (fileData) => {\r
  console.log('respondHandler', fileData);\r
  // return Promise.reject('abc');\r
};\r
\r
const onBeroreRemoveFile = (fileData) => {\r
  return new Promise(function (resolve, reject) {\r
    const res = window.confirm(\`确定要移除"\${fileData.name}"文件吗？\`);\r
    return res ? resolve() : reject(res);\r
  });\r
};\r
\r
// 显示图片编辑弹窗\r
const showImageEditorDialog = (file) => {\r
  dialogFile.value = file;\r
  loading.value = true;\r
  generatePreviewUrl(file)\r
    .then(res => {\r
      dialogImgPreviewUrl.value = res;\r
      cropperImgSrc.value = res;\r
      modalDialogRef.value.showModal();\r
      nextTick(() => {\r
        showvueCropper.value = true;\r
        loading.value = false;\r
      });\r
    })\r
    .catch((error) => {\r
      loading.value = false;\r
      alert(error.message);\r
    });\r
};\r
\r
const dialogCancel = () => {\r
  console.log('弹窗关闭了');\r
  loading.value = true;\r
  addFileToUploader(dialogFile.value);\r
  modalDialogRef.value.close();\r
  dialogFile.value = null;\r
  dialogImgPreviewUrl.value = '';\r
  cropperImgSrc.value = '';\r
  showvueCropper.value = false;\r
  loading.value = false;\r
};\r
\r
const dialogConfirm = () => {\r
  loading.value = true;\r
  addFileToUploader(cropperGetImageData());\r
  modalDialogRef.value.close();\r
  dialogFile.value = null;\r
  dialogImgPreviewUrl.value = '';\r
  cropperImgSrc.value = '';\r
  showvueCropper.value = false;\r
  loading.value = false;\r
};\r
\r
// 将文件添加到上传器\r
const addFileToUploader = (fileData) => {\r
  const currentDialogFile = dialogFile.value;\r
  uploaderRef.value.addFile({\r
    name: currentDialogFile.name,\r
    type: currentDialogFile.type,\r
    file: fileData,\r
    previewUrl: typeof fileData == 'string' ? fileData : '',\r
    extendData: {\r
      originalImageData: dialogImgPreviewUrl.value\r
    }\r
  });\r
};\r
\r
const cropperGetImageData = () => {\r
  const base64Img = cropperRef.value.getCroppedCanvas().toDataURL();\r
  console.log('cropperGetImageData', base64Img);\r
  return base64Img;\r
};\r
\r
const cropperReset = () => {\r
  cropperRef.value.reset();\r
};\r
\r
const cropperRotate = (degIncrements) => {\r
  let deg = cropperRotateDeg.value + (degIncrements || 1);\r
  if (deg > 360) {\r
    deg = 360;\r
  } else if (deg < -360) {\r
    deg = -360;\r
  }\r
  cropperRotateDeg.value = deg;\r
  cropperRef.value.rotate(deg);\r
};\r
\r
const cropperFlipX = () => {\r
  let scale = flipXDir.value;\r
  scale = scale ? -scale : -1;\r
  cropperRef.value.scaleX(scale);\r
  flipXDir.value = scale;\r
};\r
\r
const cropperFlipY = () => {\r
  let scale = flipYDir.value;\r
  scale = scale ? -scale : -1;\r
  cropperRef.value.scaleY(scale);\r
  flipYDir.value = scale;\r
};\r
<\/script>\r
\r
<style lang="scss" scoped>\r
.image-edit-dialog {\r
  border: none;\r
  border-radius: 12px;\r
  padding: 0;\r
  box-shadow: 0 20px 60px rgba(0,0,0,0.3);\r
  width: 90%;\r
  max-width: 768px;\r
}\r
\r
.image-edit-dialog::backdrop {\r
  background: rgba(0,0,0,0.5);\r
  backdrop-filter: blur(3px);\r
}\r
\r
.dialog-header {\r
  background: linear-gradient(45deg, #667eea, #764ba2);\r
  color: white;\r
  padding: 15px 30px;\r
  border-radius: 12px 12px 0 0;\r
}\r
\r
.dialog-header h2 {\r
  font-size: 18px;\r
}\r
\r
.dialog-content {\r
  //display: flex;\r
  padding: 20px 30px;\r
}\r
dialog button {\r
  background: linear-gradient(45deg, #667eea, #764ba2);\r
  color: white;\r
  border: none;\r
  outline: none;\r
  padding: 10px 20px;\r
  border-radius: 6px;\r
  cursor: pointer;\r
  font-size: 14px;\r
  transition: all 0.3s ease;\r
}\r
.vue-cropper{\r
  flex: 1;\r
  height: 420px;\r
}\r
.img-operate-area{\r
  padding-top: 15px;\r
  dl{\r
    display: inline-block;\r
    margin: 0;\r
  }\r
  dt{\r
    font-weight: bold;\r
  }\r
  dd{\r
    margin: 5px 0 15px 25px;\r
  }\r
  button{\r
    display: inline-block;\r
    vertical-align: bottom;\r
    margin-left: 15px;\r
    margin-bottom: 15px;\r
  }\r
}\r
.cropper-preview{\r
  width: 120px;\r
  height: 200px;\r
  overflow: hidden;\r
}\r
\r
.dialog-footer {\r
  padding: 20px;\r
  border-top: 1px solid #eee;\r
  display: flex;\r
  justify-content: flex-end;\r
  gap: 10px;\r
}\r
\r
.close-btn {\r
  background: #6c757d;\r
}\r
\r
.close-btn:hover {\r
  background: #5a6268;\r
}\r
</style>\r
`;export{r as default};
