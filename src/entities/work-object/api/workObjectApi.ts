import { apiClient } from '@/shared/api'
import type { WorkObject, CreateWorkObjectDto, UpdateWorkObjectDto } from '@/shared/api/types'

export const workObjectApi = {
  async getWorkObjects(): Promise<WorkObject[]> {
    return apiClient.get<WorkObject[]>('/work-objects')
  },

  async getWorkObject(id: string): Promise<WorkObject> {
    return apiClient.get<WorkObject>(`/work-objects/${id}`)
  },

  async createWorkObject(data: CreateWorkObjectDto): Promise<WorkObject> {
    return apiClient.post<WorkObject>('/work-objects', data)
  },

  async updateWorkObject(id: string, data: UpdateWorkObjectDto): Promise<WorkObject> {
    return apiClient.put<WorkObject>(`/work-objects/${id}`, data)
  },

  async deleteWorkObject(id: string): Promise<void> {
    return apiClient.delete(`/work-objects/${id}`)
  }
}
