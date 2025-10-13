export default defineNuxtPlugin((nuxtApp) => {
  // API base URL configuration
  const config = useRuntimeConfig()
  
  // You can add global API interceptors here
  const api = $fetch.create({
    baseURL: config.public.apiBase || '/api',
    onRequest({ options }) {
      // Add auth token to headers if available
      const token = useCookie('auth_token')
      if (token.value) {
        options.headers = new Headers(options.headers as HeadersInit)
        options.headers.set('Authorization', `Bearer ${token.value}`)
      }
    },
    onResponseError({ response }) {
      // Handle global errors
      if (response.status === 401) {
        // Redirect to login on unauthorized
        navigateTo('/auth/login')
      }
    }
  })

  return {
    provide: {
      api
    }
  }
})

