import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
  id: string
  name: string
  email: string
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  login: (email: string) => Promise<void>
  logout: () => void
  setError: (error: string | null) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
      login: async (email: string) => {
        set({ isLoading: true, error: null })
        try {
          // Simulate API call
          await new Promise(resolve => setTimeout(resolve, 1000))
          set({ 
            user: { id: '1', name: 'Strategic Admin', email }, 
            isAuthenticated: true, 
            isLoading: false 
          })
        } catch (err) {
          set({ error: 'Authentication failed', isLoading: false })
        }
      },
      logout: () => set({ user: null, isAuthenticated: false }),
      setError: (error) => set({ error })
    }),
    {
      name: 'agrismart-auth-storage',
    }
  )
)
