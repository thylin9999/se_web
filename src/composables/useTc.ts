import { Converter } from 'opencc-js'
import { useLocaleStore } from '~/stores/locale'

/** 未接入 i18n 的繁体文案：简体环境下自动 OpenCC 转换 */
let toCN: ((text: string) => string) | null = null

export function useTc() {
  const localeStore = useLocaleStore()

  return (traditionalText: string) => {
    if (localeStore.locale === 'zh-TW')
      return traditionalText
    if (!toCN)
      toCN = Converter({ from: 'tw', to: 'cn' }) as (text: string) => string
    return toCN(traditionalText)
  }
}
