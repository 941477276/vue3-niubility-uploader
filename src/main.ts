import { createApp } from 'vue'
import { createI18n } from 'vue-i18n'
import App from './App.vue'
import router from './router/index'

// 导入页面语言包
import pageCn from './page-locales/cn.ts'
import pageEn from './page-locales/en.ts'

// 导入上传组件语言包
import uploaderCn from '@/components/uploader/locale/lang/zh-CN.js'
import uploaderEn from '@/components/uploader/locale/lang/en.js'
import uploaderLangUtil from '@/components/uploader/locale'

// 导入公共组件
import DemoBox from '@/components/demo-box/DemoBox.vue'


// 合并语言包
const messages = {
  cn: {
    ...pageCn,
    ...uploaderCn
  },
  en: {
    ...pageEn,
    ...uploaderEn
  }
}

// 创建 i18n 实例
const i18n = createI18n({
  legacy: true, // 使用 Options API 模式，兼容 Options API 组件
  locale: 'cn', // 默认语言
  fallbackLocale: 'cn', // 回退语言
  messages
})

// 配置上传组件使用 app 的 i18n
uploaderLangUtil.i18n((key: string) => {
  return i18n.global.t(key)
})

const app = createApp(App)
app.component('DemoBox', DemoBox)
app.use(router)
app.use(i18n)
app.mount('#app')
