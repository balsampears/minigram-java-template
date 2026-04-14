import request from './request'

const BASE = '/demoApi'

export function getDemoList(params?: Record<string, unknown>) {
  return request.get(BASE, params)
}

export function getDemoById(id: string | number) {
  return request.get(`${BASE}/${id}`)
}

export function createDemo(data: Record<string, unknown>) {
  return request.post(BASE, data)
}

export function updateDemo(id: string | number, data: Record<string, unknown>) {
  return request.put(`${BASE}/${id}`, data)
}

export function deleteDemo(id: string | number) {
  return request.delete(`${BASE}/${id}`)
}
