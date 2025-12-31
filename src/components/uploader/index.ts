import type { App } from 'vue'
import Vue3NubilityUploader from './FileUploader.vue'
import { version } from '@/version'

const uploaderName = 'Vue3NubilityUploader'
// Install function for Vue.use()
Vue3NubilityUploader.install = function(app: App) {
  const name = Vue3NubilityUploader.name || uploaderName
  app.component(name, Vue3NubilityUploader)
}
Vue3NubilityUploader.version = version

// Default export
export default Vue3NubilityUploader

// Named export
export {
  Vue3NubilityUploader,
  version
}

export * from './types'
