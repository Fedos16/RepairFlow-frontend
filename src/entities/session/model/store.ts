import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authApi } from '../api/authApi'
import { saveTokens, saveUser, clearAll, getTokens, getUser } from '@/shared/utils/storage'
import type { User, LoginCredentials, RegisterUserData } from '@/shared/api/types'

export const useSessionStore = defineStore('session', () => {
  const user = ref<User | null>(null)
  const accessToken = ref<string | null>(null)
  const refreshToken = ref<string | null>(null)
  const sessionId = ref<string | null>(null)

  const isAuthenticated = computed(() => !!accessToken.value && !!user.value)

  function initFromStorage() {
    const tokens = getTokens()
    const storedUser = getUser()

    if (tokens.accessToken) {
      accessToken.value = tokens.accessToken
      refreshToken.value = tokens.refreshToken
      sessionId.value = tokens.sessionId
    }

    if (storedUser) {
      user.value = storedUser
    }
  }

  async function login(credentials: LoginCredentials) {
    const response = await authApi.login(credentials)

    accessToken.value = response.accessToken
    refreshToken.value = response.refreshToken
    sessionId.value = response.sessionId
    user.value = response.user

    saveTokens({
      accessToken: response.accessToken,
      refreshToken: response.refreshToken,
      sessionId: response.sessionId
    })
    saveUser(response.user)
  }

  async function register(data: RegisterUserData) {
    const response = await authApi.register(data)

    accessToken.value = response.accessToken
    refreshToken.value = response.refreshToken
    sessionId.value = response.sessionId
    user.value = response.user

    saveTokens({
      accessToken: response.accessToken,
      refreshToken: response.refreshToken,
      sessionId: response.sessionId
    })
    saveUser(response.user)

    return response
  }

  async function logout() {
    try {
      await authApi.logout()
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      accessToken.value = null
      refreshToken.value = null
      sessionId.value = null
      user.value = null
      clearAll()
    }
  }

  return {
    user,
    accessToken,
    refreshToken,
    sessionId,
    isAuthenticated,
    initFromStorage,
    login,
    register,
    logout
  }
})
