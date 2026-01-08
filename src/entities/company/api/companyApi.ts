import { apiClient } from '@/shared/api'
import type { Company, CompanyMember, Role } from '@/shared/api/types'

export const companyApi = {
  async getCompany(id: string): Promise<Company> {
    return apiClient.get<Company>(`/company/${id}`)
  },

  async getMembers(companyId: string): Promise<CompanyMember[]> {
    return apiClient.get<CompanyMember[]>(`/company/${companyId}/members`)
  },

  async getRoles(companyId: string): Promise<Role[]> {
    return apiClient.get<Role[]>(`/company/${companyId}/roles`)
  }
}
