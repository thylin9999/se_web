import { showFailToast } from 'vant'
import type { ErrorMessageMode } from '~/types/expand/axios'

export function checkStatus(
  status: number,
  errorMessageMode: ErrorMessageMode = 'message',
): void {
  let errMessage = ''

  switch (status) {
    case 400:
      errMessage = '無効なリクエスト!'
      break
    case 401:
      errMessage = 'ユーザーには権限がありません!'
      break
    case 403:
      errMessage = 'ユーザーは許可されていますが、アクセスは禁止されています!'
      break
    case 404:
      errMessage = 'ネットワークリクエストエラー、リソースが見つかりませんでした!'
      break
    case 405:
      errMessage = 'ネットワークリクエストエラー、リクエストメソッドは許可されていません!'
      break
    case 408:
      errMessage = 'ネットワークリクエストのタイムアウト!'
      break
    case 500:
      errMessage = 'サーバーエラー。管理者に連絡してください!'
      break
    case 501:
      errMessage = 'ネットワークが実装されていない!'
      break
    case 502:
      errMessage = 'ネットワークエラー!'
      break
    case 503:
      errMessage = 'サービスが利用できません。サーバーが一時的に過負荷になっているか、メンテナンス中です。!'
      break
    case 504:
      errMessage = 'ネットワークタイムアウト!'
      break
    case 505:
      errMessage = 'http バージョンはこのリクエストをサポートしていません!'
      break
    default:
  }
  if (errMessage)
    showFailToast('リクエストエラー')
}
