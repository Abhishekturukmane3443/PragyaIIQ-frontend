/**
 * PragyaIQ v3 — Date formatting composable
 * All dates displayed as dd/mm/yyyy with 12-hour IST time.
 * Backend sends dates in IST already (MySQL session timezone +05:30).
 */
export function useDate() {
  const formatDate = (dateStr: string | null | undefined): string => {
    if (!dateStr) return ''
    try {
      const str = String(dateStr).trim()

      // Parse "YYYY-MM-DD HH:MM:SS"
      const match = str.match(/^(\d{4})-(\d{2})-(\d{2})\s+(\d{2}):(\d{2}):?(\d{2})?$/)
      if (match) {
        const [, year, month, day, hours, minutes] = match
        const h = parseInt(hours)
        const period = h >= 12 ? 'PM' : 'AM'
        const h12 = h === 0 ? 12 : h > 12 ? h - 12 : h
        return `${day}/${month}/${year} ${String(h12).padStart(2, '0')}:${minutes} ${period}`
      }

      // Parse "YYYY-MM-DD"
      const dateOnly = str.match(/^(\d{4})-(\d{2})-(\d{2})$/)
      if (dateOnly) {
        const [, year, month, day] = dateOnly
        return `${day}/${month}/${year}`
      }

      // Parse ISO format "YYYY-MM-DDTHH:MM:SS"
      const isoMatch = str.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):?(\d{2})?/)
      if (isoMatch) {
        const [, year, month, day, hours, minutes] = isoMatch
        const h = parseInt(hours)
        const period = h >= 12 ? 'PM' : 'AM'
        const h12 = h === 0 ? 12 : h > 12 ? h - 12 : h
        return `${day}/${month}/${year} ${String(h12).padStart(2, '0')}:${minutes} ${period}`
      }

      return str
    } catch {
      return String(dateStr)
    }
  }

  const formatDateOnly = (dateStr: string | null | undefined): string => {
    if (!dateStr) return ''
    try {
      const str = String(dateStr).trim()
      const match = str.match(/^(\d{4})-(\d{2})-(\d{2})/)
      if (match) {
        const [, year, month, day] = match
        return `${day}/${month}/${year}`
      }
      return str
    } catch {
      return String(dateStr)
    }
  }

  const formatTimeOnly = (dateStr: string | null | undefined): string => {
    if (!dateStr) return ''
    try {
      const str = String(dateStr).trim()
      const match = str.match(/(\d{2}):(\d{2}):?(\d{2})?/)
      if (match) {
        const [, hours, minutes] = match
        const h = parseInt(hours)
        const period = h >= 12 ? 'PM' : 'AM'
        const h12 = h === 0 ? 12 : h > 12 ? h - 12 : h
        return `${String(h12).padStart(2, '0')}:${minutes} ${period}`
      }
      return str
    } catch {
      return String(dateStr)
    }
  }

  return { formatDate, formatDateOnly, formatTimeOnly }
}
