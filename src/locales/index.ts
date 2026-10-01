import { createI18n } from 'vue-i18n'
import zhTW from './zh-TW'
import zhCN from './zh-CN'

export type AppLocale = 'zh-TW' | 'zh-CN'

export const LOCALE_STORAGE_KEY = 'app_locale'

export function getSavedLocale(): AppLocale {
  if (typeof localStorage === 'undefined')
    return 'zh-TW'
  const saved = localStorage.getItem(LOCALE_STORAGE_KEY)
  return saved === 'zh-CN' ? 'zh-CN' : 'zh-TW'
}

export const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  locale: getSavedLocale(),
  fallbackLocale: 'zh-TW',
  messages: {
    'zh-TW': zhTW,
    'zh-CN': zhCN,
  },
})

export function setI18nLocale(locale: AppLocale) {
  i18n.global.locale.value = locale
  if (typeof document !== 'undefined')
    document.documentElement.lang = locale
}
