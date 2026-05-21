/**
 * PragyaIQ v3 — Auth composable
 */
export function useAuth() {
  const user = ref<any>(null)
  const isLoggedIn = ref(false)

  if (import.meta.client) {
    const stored = localStorage.getItem('pragyaiq_user')
    if (stored) {
      try {
        user.value = JSON.parse(stored)
        isLoggedIn.value = true
      } catch {}
    }
  }

  const login = async (email: string, password: string): Promise<{ success: boolean; error: string | null }> => {
    try {
      const { data, error } = await useApi<any>('/api/auth/login', {
        method: 'POST',
        body: { email, password },
      })
      if (error) return { success: false, error }
      if (data && data.token) {
        localStorage.setItem('pragyaiq_token', data.token)
        localStorage.setItem('pragyaiq_user', JSON.stringify(data.user))
        user.value = data.user
        isLoggedIn.value = true
        return { success: true, error: null }
      }
      return { success: false, error: 'No token received' }
    } catch (e: any) {
      return { success: false, error: e?.message || 'Connection failed. Is the backend running?' }
    }
  }

  const logout = () => {
    if (import.meta.client) {
      localStorage.removeItem('pragyaiq_token')
      localStorage.removeItem('pragyaiq_user')
      user.value = null
      isLoggedIn.value = false
      window.location.href = '/login'
    }
  }

  return { user, isLoggedIn, login, logout }
}
