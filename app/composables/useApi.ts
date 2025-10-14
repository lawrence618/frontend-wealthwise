export const useApi = () => {
  const config = useRuntimeConfig()
  const baseURL = config.public.apiBase

  const request = async <T>(
    endpoint: string,
    options: any = {}
  ): Promise<T> => {
    const requestConfig = {
      baseURL,
      credentials: 'include' as RequestCredentials,
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...options.headers
      }
    }

    try {
      const response = await $fetch<T>(endpoint, requestConfig)
      return response
    } catch (error) {
      console.error('API request failed:', error)
      throw error
    }
  }

  const get = <T>(endpoint: string, options?: any) =>
    request<T>(endpoint, { ...options, method: 'GET' })

  const post = <T>(endpoint: string, data?: Record<string, unknown>, options?: any) =>
    request<T>(endpoint, {
      ...options,
      method: 'POST',
      body: data
    })

  const put = <T>(endpoint: string, data?: Record<string, unknown>, options?: any) =>
    request<T>(endpoint, {
      ...options,
      method: 'PUT',
      body: data
    })

  const del = <T>(endpoint: string, options?: any) =>
    request<T>(endpoint, { ...options, method: 'DELETE' })

  return {
    request,
    get,
    post,
    put,
    delete: del
  }
}
