import { deffHttp } from '~/utils/axios'

// 后面补类型
enum Api {
  APP_CONFIGS = '/api/configs', // 公共配置
  APP_ANNOUNCEMENT = '/api/sysNotice', // 网站公告
  APP_SYSTEMMSG = '/api/messages', // 消息列表
  APP_AUTODEMO = 'https://api.xo888n.com/api/autoDemo',
}

export function getConfigs() {
  return deffHttp.post(
    { url: Api.APP_CONFIGS },
    { errorMessageMode: 'message', withToken: false },
  )
}

export function getAnnouncement(params: any) {
  return deffHttp.post(
    { url: Api.APP_ANNOUNCEMENT, data: params },
    { errorMessageMode: 'message', withToken: true },
  )
}

export function getSystemMsgs(params: any) {
  return deffHttp.post(
    { url: Api.APP_SYSTEMMSG, data: params },
    { errorMessageMode: 'message', withToken: true },
  )
}

export function autoLogin() {
  return deffHttp.post(
    { url: Api.APP_AUTODEMO },
    { errorMessageMode: 'message', withToken: false },
  )
}
