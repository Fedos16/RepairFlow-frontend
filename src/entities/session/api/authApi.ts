import { apiClient } from '@/shared/api'
import type {
  LoginCredentials,
  RegisterUserData,
  LoginResponse,
  RegisterResponse,
  RefreshTokenData
} from '@/shared/api/types'

export const authApi = {
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    return apiClient.post<LoginResponse>('/auth/login', credentials)
  },

  async register(data: RegisterUserData): Promise<RegisterResponse> {
    return apiClient.post<RegisterResponse>('/auth/register', data)
  },

  async logout(): Promise<void> {
    return apiClient.post<void>('/auth/logout')
  },

  async refresh(data: RefreshTokenData): Promise<LoginResponse> {
    return apiClient.post<LoginResponse>('/auth/refresh', data)
  }
}
