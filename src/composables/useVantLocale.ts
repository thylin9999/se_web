import zhCN from 'vant/es/locale/lang/zh-CN'
import zhHK from 'vant/es/locale/lang/zh-HK'
import { useLocaleStore } from '~/stores/locale'

/** Vant 组件文案：繁体用 zh-HK，简体用 zh-CN */
export function useVantLocale() {
  const localeStore = useLocaleStore()

  return computed(() =>
    localeStore.locale === 'zh-CN' ? zhCN : zhHK,
  )
}
