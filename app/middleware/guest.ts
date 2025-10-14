export default defineNuxtRouteMiddleware(async (to, from) => {
  const { fetchUser, isAuthenticated, token } = useAuth()

  // Only try to fetch user if we have a token
  if (!isAuthenticated.value && token.value) {
    try {
      await fetchUser()
    } catch (error) {
      // User is not authenticated, allow access to guest routes
      return
    }
  }

  // If user is authenticated, redirect to dashboard
  if (isAuthenticated.value) {
    return navigateTo('/dashboard')
  }
})


