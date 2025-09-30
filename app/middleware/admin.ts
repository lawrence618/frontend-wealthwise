export default defineNuxtRouteMiddleware((_to) => {
  const { user } = useAuth()
  
  // Check if user is admin
  if (!user.value || user.value.role !== 'admin') {
    throw createError({
      statusCode: 403,
      statusMessage: 'Access denied. Admin privileges required.'
    })
  }
})
