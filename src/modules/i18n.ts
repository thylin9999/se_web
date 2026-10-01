import type { UserModule } from '~/types'
import { Converter } from 'opencc-js'
import { i18n } from '~/locales'

const openccToCN = Converter({ from: 'tw', to: 'cn' }) as (text: string) => string

export const install: UserModule = ({ app, isClient }) => {
  app.use(i18n)

  if (isClient) {
    app.config.globalProperties.$tc = (text: string) => {
      const locale = localStorage.getItem('app_locale')
      return locale === 'zh-CN' ? openccToCN(text) : text
    }
  }
}
