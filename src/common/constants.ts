import { generateRandomString, insertRandomStringIntoURL } from '~/utils/tools'

const { VITE_CRYPTO_STORAGE_KEY, VITE_API_URL, VITE_ADMIN_NAME, VITE_VIEWPORTWIDTH }
    = import.meta.env
const randomString = generateRandomString(10)
const url = insertRandomStringIntoURL(VITE_API_URL, randomString)
/** 静态默认值；运行时请求请用 getApiUrl() */
const API_URL = VITE_API_URL
const ADMIN_NAME = VITE_ADMIN_NAME
const CRYPTO_STORAGE_KEY = VITE_CRYPTO_STORAGE_KEY
const VIEWPORTWIDTH = VITE_VIEWPORTWIDTH

export { API_URL, ADMIN_NAME, CRYPTO_STORAGE_KEY, VIEWPORTWIDTH }
