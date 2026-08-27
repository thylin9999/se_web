/** API 线路切换：持久化到 localStorage，请求时动态读取 */

const STORAGE_KEY = 'app_selected_api_url'

// const DEFAULT_API_URL = (import.meta.env.VITE_API_URL as string) || 'https://api.ufimvk.cn'
const DEFAULT_API_URL = (import.meta.env.VITE_API_URL as string) || 'http://127.0.0.1:8000'

/** 线路列表：优先读环境变量，否则用产品默认三条 */
function resolveApiLines(): string[] {
  const fromEnv = (import.meta.env.VITE_API_LINES as string | undefined)
    ?.split(',')
    .map(s => s.trim())
    .filter(Boolean)

  if (fromEnv?.length)
    return fromEnv

  return [
    // 'https://djj.ghskkop.cn',
    // 'https://api.mbkwwp.cn',
    // 'https://api.ufimvk.cn',
    // 'https://api.jyipaq.cn',
    'http://127.0.0.1:8000',
  ]
}

export const API_LINES = resolveApiLines()

export interface ApiLineItem {
  id: number
  name: string
  url: string
}

export function getApiLineList(): ApiLineItem[] {
  return API_LINES.map((url, index) => ({
    id: index + 1,
    name: `线路${index + 1}`,
    url,
  }))
}

export function getApiUrl(): string {
  if (typeof window === 'undefined')
    return DEFAULT_API_URL

  const saved = window.localStorage.getItem(STORAGE_KEY)
  if (saved && API_LINES.includes(saved))
    return saved

  return DEFAULT_API_URL
}

export function getCurrentApiLine(): ApiLineItem {
  const url = getApiUrl()
  return getApiLineList().find(item => item.url === url) ?? getApiLineList()[0]
}

/** 切换线路并整页重新访问 */
export function switchApiLine(url: string) {
  if (!API_LINES.includes(url))
    return

  window.localStorage.setItem(STORAGE_KEY, url)
  window.location.reload()
}
