export interface User {
  id: number
  name: string
  email: string
  phone?: string
  date_of_birth?: string
  profile_picture?: string
  preferences?: Record<string, any>
  is_active: boolean
  last_login_at?: string
  email_verified_at?: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  name: string
  email: string
  password: string
  password_confirmation: string
  phone?: string
  date_of_birth?: string
}

export const useAuth = () => {
  const user = useState<User | null>('user', () => null)
  const token = useState<string | null>('auth-token', () => null)
  const tokenCookie = useCookie('auth_token', {
    maxAge: 60 * 60 * 24 * 7, // 7 days
    sameSite: 'lax',
  })
  const isLoading = useState<boolean>('auth-loading', () => false)
  const config = useRuntimeConfig()
  const router = useRouter()

  const apiBase = config.public.apiBase

  // Initialize token from cookie on mount
  if (!token.value && tokenCookie.value) {
    token.value = tokenCookie.value
  }

  // Get authorization headers
  const getAuthHeaders = (): Record<string, string> | undefined => {
    const currentToken = token.value || tokenCookie.value
    if (currentToken) {
      return {
        'Authorization': `Bearer ${currentToken}`
      }
    }
    return undefined
  }

  // Fetch the authenticated user
  const fetchUser = async (): Promise<User | null> => {
    // Don't try to fetch if no token exists
    const currentToken = token.value || tokenCookie.value
    if (!currentToken) {
      user.value = null
      return null
    }

    try {
      const headers = getAuthHeaders()
      const response = await $fetch<{ user: User }>('/v1/me', {
        baseURL: apiBase,
        ...(headers && { headers }),
      })
      user.value = response.user
      return response.user
    } catch (error: any) {
      console.error('Fetch user error:', error)
      // Clear auth state on error
      user.value = null
      token.value = null
      tokenCookie.value = null
      return null
    }
  }

  // Login
  const login = async (credentials: LoginCredentials) => {
    isLoading.value = true
    try {
      // Perform login
      const response = await $fetch<{ message: string; user: User; token: string }>('/v1/login', {
        method: 'POST',
        baseURL: apiBase,
        body: credentials,
      })

      // Store token in both state and cookie
      token.value = response.token
      tokenCookie.value = response.token
      user.value = response.user

      // Redirect to dashboard
      await router.push('/dashboard')

      return response
    } catch (error: any) {
      console.error('Login error:', error)
      throw error
    } finally {
      isLoading.value = false
    }
  }

  // Register
  const register = async (data: RegisterData) => {
    isLoading.value = true
    try {
      // Perform registration
      const response = await $fetch<{ message: string; user: User; token: string }>('/v1/register', {
        method: 'POST',
        baseURL: apiBase,
        body: data,
      })

      // Store token in both state and cookie
      token.value = response.token
      tokenCookie.value = response.token
      user.value = response.user

      // Redirect to dashboard
      await router.push('/dashboard')

      return response
    } catch (error: any) {
      console.error('Registration error:', error)
      throw error
    } finally {
      isLoading.value = false
    }
  }

  // Logout
  const logout = async () => {
    isLoading.value = true
    try {
      const headers = getAuthHeaders()
      await $fetch('/v1/logout', {
        method: 'POST',
        baseURL: apiBase,
        ...(headers && { headers }),
      })

      // Clear token and user from state and cookie
      token.value = null
      tokenCookie.value = null
      user.value = null

      // Redirect to login
      await router.push('/auth/login')
    } catch (error) {
      console.error('Logout error:', error)
      // Clear local state even if request fails
      token.value = null
      tokenCookie.value = null
      user.value = null
      await router.push('/auth/login')
    } finally {
      isLoading.value = false
    }
  }

  // Check if user is authenticated
  const isAuthenticated = computed(() => user.value !== null && token.value !== null)

  return {
    user: readonly(user),
    token: readonly(token),
    isLoading: readonly(isLoading),
    isAuthenticated,
    login,
    register,
    logout,
    fetchUser,
  }
}
