/**
 * PragyaIQ v3 — Toast notification composable
 */
const toasts = ref([])
let toastId = 0

export function useToast() {
  const show = (message, type = 'info') => {
    const id = ++toastId
    toasts.value.push({ id, message, type })
    setTimeout(() => {
      const idx = toasts.value.findIndex(t => t.id === id)
      if (idx !== -1) toasts.value.splice(idx, 1)
    }, 4000)
  }

  const success = (message) => show(message, 'success')
  const error = (message) => show(message, 'error')
  const info = (message) => show(message, 'info')

  return { toasts, success, error, info }
}
