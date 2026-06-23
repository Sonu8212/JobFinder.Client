import api from './client'

export interface RegisterRequest {
  firstName: string
  lastName: string
  email: string
  password: string
  confirmPassword: string
  role?: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface AuthResponse {
  userId: string
  email: string
  firstName: string
  lastName: string
  roles: string[]
  accessToken: string
  refreshToken: string
  accessTokenExpiresAt: string
  searchPoints: number
}

export interface RegisterResponse {
  userId: string
  email: string
  searchPoints: number
  message: string
}

export interface MeResponse {
  userId: string
  email: string
  roles: string[]
}

export const register = (data: RegisterRequest) =>
  api.post<RegisterResponse>('/auth/register', data).then((r) => r.data)

export const login = (data: LoginRequest) =>
  api.post<AuthResponse>('/auth/login', data).then((r) => r.data)

export const logout = () => api.post('/auth/logout')

export const getMe = () => api.get<MeResponse>('/auth/me').then((r) => r.data)
