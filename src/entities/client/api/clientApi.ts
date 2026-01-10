import { apiClient } from '@/shared/api'
import type { Client, CreateClientDto, UpdateClientDto } from '@/shared/api/types'

export const clientApi = {
  async getClients(): Promise<Client[]> {
    return apiClient.get<Client[]>('/clients')
  },

  async getClient(id: string): Promise<Client> {
    return apiClient.get<Client>(`/clients/${id}`)
  },

  async createClient(data: CreateClientDto): Promise<Client> {
    return apiClient.post<Client>('/clients', data)
  },

  async updateClient(id: string, data: UpdateClientDto): Promise<Client> {
    return apiClient.put<Client>(`/clients/${id}`, data)
  },

  async deleteClient(id: string): Promise<void> {
    return apiClient.delete(`/clients/${id}`)
  }
}
