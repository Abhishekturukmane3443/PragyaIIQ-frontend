/**
 * Global auth middleware — redirects to /login if no token.
 * Skips on server-side and for public routes.
 */
export default defineNuxtRouteMiddleware((to) => {
  // Skip on server
  if (import.meta.server) return

  const publicRoutes = ['/login', '/']
  if (publicRoutes.includes(to.path)) return

  const token = localStorage.getItem('pragyaiq_token')
  if (!token) {
    return navigateTo('/login', { replace: true })
  }
})
