export const useApi = () => {
  const baseURL = '/api'

  const request = async <T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> => {
    const config = {
      baseURL,
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      }
    }

    try {
      const response = await $fetch<T>(endpoint, config)
      return response
    } catch (error) {
      console.error('API request failed:', error)
      throw error
    }
  }

  const get = <T>(endpoint: string, options?: RequestInit) =>
    request<T>(endpoint, { ...options, method: 'GET' })

  const post = <T>(endpoint: string, data?: Record<string, unknown>, options?: RequestInit) =>
    request<T>(endpoint, {
      ...options,
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined
    })

  const put = <T>(endpoint: string, data?: Record<string, unknown>, options?: RequestInit) =>
    request<T>(endpoint, {
      ...options,
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined
    })

  const del = <T>(endpoint: string, options?: RequestInit) =>
    request<T>(endpoint, { ...options, method: 'DELETE' })

  return {
    request,
    get,
    post,
    put,
    delete: del
  }
}
