export default defineNuxtRouteMiddleware(async (to, from) => {
  const { fetchUser, isAuthenticated, token } = useAuth()

  // If user is not loaded yet but we have a token, try to fetch
  if (!isAuthenticated.value && token.value) {
    try {
      await fetchUser()
    } catch (error) {
      // If fetch fails, clear token and redirect to login
      return navigateTo('/auth/login')
    }
  }

  // If still not authenticated after fetch attempt, redirect to login
  if (!isAuthenticated.value) {
    return navigateTo('/auth/login')
  }
})


