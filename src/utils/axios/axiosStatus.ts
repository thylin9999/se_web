import { showFailToast } from 'vant'
import type { ErrorMessageMode } from '~/types/expand/axios'

export function checkStatus(
  status: number,
  errorMessageMode: ErrorMessageMode = 'message',
): void {
  let errMessage = ''

  switch (status) {
    case 400:
      errMessage = '請求無效!'
      break
    case 401:
      errMessage = '用戶沒有權限!'
      break
    case 403:
      errMessage = '用戶得到授權，但是訪問是被禁止的!'
      break
    case 404:
      errMessage = '網絡請求錯誤,未找到該資源!'
      break
    case 405:
      errMessage = '網絡請求錯誤,請求方法未允許!'
      break
    case 408:
      errMessage = '網絡請求超時!'
      break
    case 500:
      errMessage = '服務器錯誤,請聯繫管理員!'
      break
    case 501:
      errMessage = '網絡未實現!'
      break
    case 502:
      errMessage = '網絡錯誤!'
      break
    case 503:
      errMessage = '服務不可用，服務器暫時過載或維護!'
      break
    case 504:
      errMessage = '網絡超時!'
      break
    case 505:
      errMessage = 'http版本不支持該請求!'
      break
    default:
  }
  if (errMessage)
    showFailToast('請求錯誤')
}
