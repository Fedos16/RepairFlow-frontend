import type { Company } from '@/shared/api/types'

export interface CompanyState {
  currentCompany: Company | null
  companies: Company[]
}
