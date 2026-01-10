import { apiClient } from '@/shared/api'
import type { Project, CreateProjectDto, UpdateProjectDto } from '@/shared/api/types'

export const projectApi = {
  async getProjects(): Promise<Project[]> {
    return apiClient.get<Project[]>('/projects')
  },

  async getProject(id: string): Promise<Project> {
    return apiClient.get<Project>(`/projects/${id}`)
  },

  async createProject(data: CreateProjectDto): Promise<Project> {
    return apiClient.post<Project>('/projects', data)
  },

  async updateProject(id: string, data: UpdateProjectDto): Promise<Project> {
    return apiClient.put<Project>(`/projects/${id}`, data)
  },

  async deleteProject(id: string): Promise<void> {
    return apiClient.delete(`/projects/${id}`)
  }
}
