const VALID_STATUSES = ['awaiting_payment', 'scheduled', 'completed', 'canceled']

export function isConsultationStatusValid(status: string): boolean {
  if (typeof status !== 'string') return false

  return VALID_STATUSES.includes(status.trim().toLowerCase())
}
