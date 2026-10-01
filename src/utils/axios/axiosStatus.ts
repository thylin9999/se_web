import { showFailToast } from 'vant'
import { i18n } from '~/locales'
import type { ErrorMessageMode } from '~/types/expand/axios'

export function checkStatus(
  status: number,
  errorMessageMode: ErrorMessageMode = 'message',
): void {
  const t = i18n.global.t
  const keyMap: Record<number, string> = {
    400: 'other.http400',
    401: 'other.http401',
    403: 'other.http403',
    404: 'other.http404',
    405: 'other.http405',
    408: 'other.http408',
    500: 'other.http500',
    501: 'other.http501',
    502: 'other.http502',
    503: 'other.http503',
    504: 'other.http504',
    505: 'other.http505',
  }
  const key = keyMap[status]
  if (key && errorMessageMode !== 'none')
    showFailToast(t(key))
}
