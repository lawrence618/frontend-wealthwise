type User = {
  id: string
  name: string
  email: string
  role: string
}

export const useAuth = () => {
  const user = ref<User | null>(null)
  const isAuthenticated = computed(() => !!user.value)
  const isLoading = ref(false)

  const login = async (credentials: { email: string; password: string }) => {
    isLoading.value = true
    try {
      // TODO: Implement actual login logic
      const response = await $fetch<{ user: User }>('/api/auth/login', {
        method: 'POST',
        body: credentials
      })
      
      user.value = response.user
      await navigateTo('/dashboard')
    } catch {
      throw new Error('Login failed')
    } finally {
      isLoading.value = false
    }
  }

  const logout = async () => {
    isLoading.value = true
    try {
      await $fetch('/api/auth/logout', {
        method: 'POST'
      })
      
      user.value = null
      await navigateTo('/')
    } catch {
      throw new Error('Logout failed')
    } finally {
      isLoading.value = false
    }
  }

  const register = async (userData: { 
    name: string; 
    email: string; 
    password: string 
  }) => {
    isLoading.value = true
    try {
      const response = await $fetch<{ user: User }>('/api/auth/register', {
        method: 'POST',
        body: userData
      })
      
      user.value = response.user
      await navigateTo('/dashboard')
    } catch {
      throw new Error('Registration failed')
    } finally {
      isLoading.value = false
    }
  }

  return {
    user: readonly(user),
    isAuthenticated,
    isLoading: readonly(isLoading),
    login,
    logout,
    register
  }
}
