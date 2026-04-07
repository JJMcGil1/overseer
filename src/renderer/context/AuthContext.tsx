import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface User {
  login: string
  avatar_url: string
  name: string | null
  bio: string | null
  public_repos: number
  followers: number
  following: number
}

interface AuthContextType {
  isAuthenticated: boolean
  user: User | null
  loading: boolean
  login: (token: string) => Promise<{ success: boolean; error?: string }>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType>(null!)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkAuth()
  }, [])

  async function checkAuth() {
    try {
      const hasToken = await window.overseer.loadToken()
      if (hasToken) {
        const res = await window.overseer.githubRequest('GET', '/user')
        if (res.data) {
          setUser(res.data)
          setIsAuthenticated(true)
        }
      }
    } catch {
      // No valid token
    } finally {
      setLoading(false)
    }
  }

  async function login(token: string) {
    try {
      await window.overseer.saveToken(token)
      const res = await window.overseer.githubRequest('GET', '/user')
      if (res.error) {
        await window.overseer.clearToken()
        return { success: false, error: res.error }
      }
      setUser(res.data)
      setIsAuthenticated(true)
      return { success: true }
    } catch (err: any) {
      await window.overseer.clearToken()
      return { success: false, error: err.message }
    }
  }

  async function logout() {
    await window.overseer.clearToken()
    setUser(null)
    setIsAuthenticated(false)
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
