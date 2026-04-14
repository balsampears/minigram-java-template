import Taro from '@tarojs/taro'
import { API_BASE_URL } from '../constants'

interface RequestOptions {
  url: string
  method?: keyof Taro.request.Method
  data?: Record<string, unknown>
  params?: Record<string, unknown>
  header?: Record<string, string>
}

interface ResponseData<T = unknown> {
  code: number
  message: string
  data: T
}

function buildUrl(url: string, params?: Record<string, unknown>): string {
  if (!params) return url
  const query = Object.entries(params)
    .filter(([, v]) => v !== undefined && v !== null)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`)
    .join('&')
  return query ? `${url}?${query}` : url
}

async function request<T = unknown>(options: RequestOptions): Promise<T> {
  const token = Taro.getStorageSync('token')
  const header: Record<string, string> = {
    'Content-Type': 'application/json',
    ...options.header,
  }
  if (token) {
    header['Authorization'] = `Bearer ${token}`
  }

  const finalUrl = buildUrl(`${API_BASE_URL}${options.url}`, options.params)

  try {
    const response = await Taro.request({
      url: finalUrl,
      method: (options.method || 'GET') as keyof Taro.request.Method,
      data: options.data,
      header,
    })

    const { statusCode, data } = response

    if (statusCode >= 200 && statusCode < 300) {
      return data as T
    }

    const msg = (data as ResponseData)?.message || '请求失败'
    Taro.showToast({ title: msg, icon: 'none' })

    if (statusCode === 401) {
      Taro.removeStorageSync('token')
    }

    return Promise.reject(new Error(msg))
  } catch (error) {
    Taro.showToast({ title: '网络异常，请稍后重试', icon: 'none' })
    return Promise.reject(error)
  }
}

request.get = <T = unknown>(url: string, params?: Record<string, unknown>) =>
  request<T>({ url, method: 'GET', params })

request.post = <T = unknown>(url: string, data?: Record<string, unknown>) =>
  request<T>({ url, method: 'POST', data })

request.put = <T = unknown>(url: string, data?: Record<string, unknown>) =>
  request<T>({ url, method: 'PUT', data })

request.delete = <T = unknown>(url: string, params?: Record<string, unknown>) =>
  request<T>({ url, method: 'DELETE', params })

export default request
