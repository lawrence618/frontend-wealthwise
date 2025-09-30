export default defineNuxtRouteMiddleware((to) => {
  const { isAuthenticated } = useAuth()
  
  // Redirect to login if not authenticated and trying to access protected routes
  if (!isAuthenticated.value && to.path.startsWith('/dashboard')) {
    return navigateTo('/auth/login')
  }
  
  // Redirect to dashboard if authenticated and trying to access auth pages
  if (isAuthenticated.value && to.path.startsWith('/auth')) {
    return navigateTo('/dashboard')
  }
})
