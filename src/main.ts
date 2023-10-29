import { ViteSSG } from 'vite-ssg'
import { setupLayouts } from 'virtual:generated-layouts'
import App from './App.vue'
import type { UserModule } from './types'
import generatedRoutes from '~pages'
import { createI18n } from 'vue-i18n';
import jp from './language/jp'
import cn from './language/cn'
const i18n = createI18n({
    locale: 'en',
    messages: {
        jp: jp, // 将日语语言文件添加到Vue-i18n实例中
        cn: cn // 将中文语言文件添加到Vue-i18n实例中
    }
});

import 'uno.css'
import 'vant/lib/index.css'
import './assets/styles/base.scss'
import './assets/styles/main.scss'

const routes = setupLayouts(generatedRoutes)

export const createApp = ViteSSG(
  App,
  { routes, base: import.meta.env.BASE_URL },
  (ctx) => {
    // install all modules under `modules/`
    Object.values(import.meta.glob<{ install: UserModule }>('./modules/*.ts', { eager: true }))
      .forEach(i => i.install?.(ctx))
    // ctx.app.use(Previewer)
    ctx.app.use(i18n)

    // 添加全局前置守卫
    ctx.router.beforeEach((to, from, next) => {
      routeInterception(routes, to, from, next)
    })
  },
)
