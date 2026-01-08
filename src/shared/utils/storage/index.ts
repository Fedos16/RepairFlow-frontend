import type { StorageData } from './types'

const STORAGE_KEYS = {
  ACCESS_TOKEN: 'accessToken',
  REFRESH_TOKEN: 'refreshToken',
  SESSION_ID: 'sessionId',
  USER: 'user',
  COMPANY: 'company'
} as const

export function saveTokens(data: StorageData): void {
  if (data.accessToken) {
    localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, data.accessToken)
  }
  if (data.refreshToken) {
    localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, data.refreshToken)
  }
  if (data.sessionId) {
    localStorage.setItem(STORAGE_KEYS.SESSION_ID, data.sessionId)
  }
}

export function getTokens(): StorageData {
  return {
    accessToken: localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN),
    refreshToken: localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN),
    sessionId: localStorage.getItem(STORAGE_KEYS.SESSION_ID)
  }
}

export function clearTokens(): void {
  localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN)
  localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN)
  localStorage.removeItem(STORAGE_KEYS.SESSION_ID)
}

export function saveUser(user: any): void {
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user))
}

export function getUser(): any | null {
  const userStr = localStorage.getItem(STORAGE_KEYS.USER)
  return userStr ? JSON.parse(userStr) : null
}

export function clearUser(): void {
  localStorage.removeItem(STORAGE_KEYS.USER)
}

export function saveCompany(company: any): void {
  localStorage.setItem(STORAGE_KEYS.COMPANY, JSON.stringify(company))
}

export function getCompany(): any | null {
  const companyStr = localStorage.getItem(STORAGE_KEYS.COMPANY)
  return companyStr ? JSON.parse(companyStr) : null
}

export function clearCompany(): void {
  localStorage.removeItem(STORAGE_KEYS.COMPANY)
}

export function clearAll(): void {
  clearTokens()
  clearUser()
  clearCompany()
}
