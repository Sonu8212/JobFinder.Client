import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { AuthResponse } from '../api/auth'

interface AuthUser {
  userId: string
  email: string
  firstName: string
  lastName: string
  roles: string[]
  searchPoints: number
}

interface AuthContextValue {
  user: AuthUser | null
  setAuth: (res: AuthResponse) => void
  clearAuth: () => void
  updateSearchPoints: (points: number) => void
}

const AuthContext = createContext<AuthContextValue>(null!)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => {
    const stored = localStorage.getItem('user')
    return stored ? JSON.parse(stored) : null
  })

  const setAuth = (res: AuthResponse) => {
    const u: AuthUser = {
      userId: res.userId,
      email: res.email,
      firstName: res.firstName,
      lastName: res.lastName,
      roles: res.roles,
      searchPoints: res.searchPoints,
    }
    localStorage.setItem('accessToken', res.accessToken)
    localStorage.setItem('refreshToken', res.refreshToken)
    localStorage.setItem('user', JSON.stringify(u))
    setUser(u)
  }

  const clearAuth = () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    localStorage.removeItem('user')
    setUser(null)
  }

  const updateSearchPoints = (points: number) => {
    setUser((prev) => {
      if (!prev) return prev
      const updated = { ...prev, searchPoints: points }
      localStorage.setItem('user', JSON.stringify(updated))
      return updated
    })
  }

  return (
    <AuthContext.Provider value={{ user, setAuth, clearAuth, updateSearchPoints }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
