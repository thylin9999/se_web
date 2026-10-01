import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { AppLocale } from '~/locales'
import { LOCALE_STORAGE_KEY, getSavedLocale, i18n, setI18nLocale } from '~/locales'

export const useLocaleStore = defineStore('locale', () => {
  const locale = ref<AppLocale>(getSavedLocale())

  const localeLabel = computed(() =>
    locale.value === 'zh-CN'
      ? i18n.global.t('setting.langZhCN')
      : i18n.global.t('setting.langZhTW'),
  )

  function setLocale(next: AppLocale) {
    locale.value = next
    setI18nLocale(next)
    localStorage.setItem(LOCALE_STORAGE_KEY, next)
  }

  setI18nLocale(locale.value)

  return {
    locale,
    localeLabel,
    setLocale,
  }
})
