// API Response types
export interface ApiResponse<T = any> {
  data?: T
  message?: string
  error?: string
}

export interface ApiError {
  message: string
  statusCode: number
  error?: string
}

// Auth types
export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterCompanyData {
  companyName: string
  adminEmail: string
  adminPassword: string
  adminFirstName: string
  adminLastName: string
}

export interface RegisterUserData {
  email: string
  password: string
  firstName: string
  lastName?: string
}

export interface LoginResponse {
  accessToken: string
  refreshToken: string
  sessionId: string
  user: User
}

export interface RegisterResponse {
  accessToken: string
  refreshToken: string
  sessionId: string
  user: User
  company?: Company
}

export interface RefreshTokenData {
  sessionId: string
  refreshToken: string
}

// User types
export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  createdAt: string
  updatedAt: string
}

// Company types
export interface Company {
  id: string
  name: string
  createdAt: string
  updatedAt: string
}

export interface CompanyMember {
  id: string
  userId: string
  companyId: string
  roleId: string
  status: 'ACTIVE' | 'SUSPENDED'
  user: User
  role: Role
}

// Role types
export interface Role {
  id: string
  companyId: string
  name: string
  isSystem: boolean
  permissions: Permission[]
}

export interface Permission {
  id: string
  name: string
  description: string
}

// Client types
export interface Client {
  id: string
  companyId: string
  firstName: string
  lastName?: string
  middleName?: string
  phone: string
  email?: string
  description?: string
  createdAt: string
  updatedAt: string
}

export interface CreateClientDto {
  firstName: string
  lastName?: string
  middleName?: string
  phone: string
  email?: string
  description?: string
}

export interface UpdateClientDto extends Partial<CreateClientDto> {}

// WorkObject types
export interface WorkObject {
  id: string
  companyId: string
  name: string
  address: string
  createdAt: string
  updatedAt: string
}

export interface CreateWorkObjectDto {
  name: string
  address: string
}

export interface UpdateWorkObjectDto extends Partial<CreateWorkObjectDto> {}

// Project types
export type ProjectStatus = 'DRAFT' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'

export interface Project {
  id: string
  companyId: string
  name: string
  description?: string
  address?: string
  status: ProjectStatus
  clientId?: string
  client?: Client
  objectId?: string
  object?: WorkObject
  createdAt: string
  updatedAt: string
}

export interface CreateProjectDto {
  name: string
  description?: string
  address?: string
  clientId?: string
  objectId?: string
}

export interface UpdateProjectDto extends Partial<CreateProjectDto> {
  status?: ProjectStatus
}
