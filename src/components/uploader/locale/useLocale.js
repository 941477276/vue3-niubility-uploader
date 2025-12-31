import { t } from './index';
// import { useI18n } from 'vue-i18n';
import { getCurrentInstance } from 'vue';

export function useLocale() {
  /* // 尝试使用 vue-i18n 的 useI18n 钩子
  let i18nTranslate = null;

  try {
    const i18n = useI18n();
    i18nTranslate = i18n.t;
  } catch (e) {
    // 如果没有 i18n 实例，使用本地的 t 函数
    console.warn('vue-i18n instance not found, using local translation');
  } */
  let currentIns = getCurrentInstance();

  console.log('currentIns', currentIns);

  const translate = (path, options) => {
    // 首先尝试使用 vue-i18n
    if (currentIns.proxy.$t) {
      try {
        const value = currentIns.proxy.$t(path, options);
        if (value !== path) {
          return value;
        }
      } catch (e) {
        // ignore
      }
    }
    // 否则使用本地的 t 函数
    return t(path, options);
  };

  return {
    t: translate,
    nbt: translate
  };
}
