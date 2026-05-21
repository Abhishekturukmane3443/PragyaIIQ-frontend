/**
 * PragyaIQ v3 — API composable
 * Wraps $fetch with JWT auth, error handling, and 401 redirect.
 */
interface ApiOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE'
  body?: any
}

interface ApiResult<T = any> {
  data: T | null
  error: string | null
}

export async function useApi<T = any>(endpoint: string, options: ApiOptions = {}): Promise<ApiResult<T>> {
  const config = useRuntimeConfig()
  const apiBase = config.public.apiBase || 'http://localhost:5000'

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  }

  if (import.meta.client) {
    const token = localStorage.getItem('pragyaiq_token')
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }
  }

  try {
    const response = await $fetch<T>(`${apiBase}${endpoint}`, {
      method: options.method || 'GET',
      headers,
      body: options.body || undefined,
    })
    return { data: response, error: null }
  } catch (err: any) {
    if (err?.response?.status === 401 || err?.status === 401 || err?.statusCode === 401) {
      if (import.meta.client) {
        localStorage.removeItem('pragyaiq_token')
        localStorage.removeItem('pragyaiq_user')
        window.location.href = '/login'
      }
      return { data: null, error: 'Unauthorized' }
    }
    const errorMessage = err?.data?.error || err?.response?._data?.error || err?.message || 'Something went wrong'
    return { data: null, error: errorMessage }
  }
}
