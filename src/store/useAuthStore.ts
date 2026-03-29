import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type UserRole = 'admin' | 'user'

export interface AppUser {
  id: string
  name: string
  email: string
  role: UserRole
  assignedZones: string[]
  isActive: boolean
  lastLogin?: string
}

// ==========================================
// MOCK USER DATABASE (Frontend Simulation)
// ==========================================
export const MOCK_USERS: AppUser[] = [
  {
    id: 'usr-001',
    name: 'Kiruba Admin',
    email: 'admin@agrismart.com',
    role: 'admin',
    assignedZones: ['Zone A', 'Zone B', 'Zone C'],
    isActive: true,
    lastLogin: '2026-03-29 09:00 AM'
  },
  {
    id: 'usr-002',
    name: 'Ravi Kumar',
    email: 'ravi@agrismart.com',
    role: 'user',
    assignedZones: ['Zone A', 'Zone B'],
    isActive: true,
    lastLogin: '2026-03-29 08:30 AM'
  },
  {
    id: 'usr-003',
    name: 'Priya Devi',
    email: 'priya@agrismart.com',
    role: 'user',
    assignedZones: ['Zone C'],
    isActive: true,
    lastLogin: '2026-03-29 07:45 AM'
  }
]

// Mock credentials map
const MOCK_CREDENTIALS: Record<string, string> = {
  'admin@agrismart.com': 'Admin@123',
  'ravi@agrismart.com': 'User@123',
  'priya@agrismart.com': 'User@123'
}

interface AuthState {
  user: AppUser | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  mockUsers: AppUser[]
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  setError: (error: string | null) => void
  checkSession: () => Promise<void>
  forgotPassword: (email: string) => Promise<string>
  // Admin: User Management
  addUser: (user: Omit<AppUser, 'id'>) => void
  updateUser: (id: string, updates: Partial<AppUser>) => void
  toggleUserStatus: (id: string) => void
  deleteUser: (id: string) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
      mockUsers: MOCK_USERS,

      login: async (email: string, password: string) => {
        set({ isLoading: true, error: null })
        try {
          // Simulate network delay
          await new Promise(resolve => setTimeout(resolve, 800))

          const expectedPassword = MOCK_CREDENTIALS[email.toLowerCase()]
          const mockUser = MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase())

          if (!mockUser || !expectedPassword) {
            throw new Error('No account found with this email address.')
          }
          if (expectedPassword !== password) {
            throw new Error('Incorrect password. Please try again.')
          }
          if (!mockUser.isActive) {
            throw new Error('Your account has been deactivated. Contact your administrator.')
          }

          set({
            user: { ...mockUser, lastLogin: new Date().toLocaleString() },
            isAuthenticated: true,
            isLoading: false
          })
        } catch (err: any) {
          set({ error: err.message || 'Authentication failed', isLoading: false })
        }
      },

      logout: () => {
        set({ user: null, isAuthenticated: false, error: null })
      },

      setError: (error) => set({ error }),

      checkSession: async () => {
        // With persist middleware the store is re-hydrated from localStorage
        // No async session check needed for mock implementation
      },

      forgotPassword: async (email: string) => {
        await new Promise(resolve => setTimeout(resolve, 600))
        const user = MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase())
        if (!user) return 'If that email exists, a reset link has been sent.'
        // In mock mode, just return the password hint
        return `Password reset simulated. Your test password is: ${MOCK_CREDENTIALS[email.toLowerCase()]}`
      },

      // ---- Admin: User Management ----
      addUser: (userPayload) => {
        const newUser: AppUser = {
          ...userPayload,
          id: `usr-${Date.now()}`,
          lastLogin: 'Never'
        }
        set(state => ({ mockUsers: [...state.mockUsers, newUser] }))
        MOCK_CREDENTIALS[userPayload.email.toLowerCase()] = 'User@123'
      },

      updateUser: (id, updates) => {
        set(state => ({
          mockUsers: state.mockUsers.map(u => u.id === id ? { ...u, ...updates } : u)
        }))
      },

      toggleUserStatus: (id) => {
        set(state => ({
          mockUsers: state.mockUsers.map(u =>
            u.id === id ? { ...u, isActive: !u.isActive } : u
          )
        }))
      },

      deleteUser: (id) => {
        set(state => ({
          mockUsers: state.mockUsers.filter(u => u.id !== id)
        }))
      }
    }),
    {
      name: 'agrismart-rbac-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        mockUsers: state.mockUsers
      })
    }
  )
)
