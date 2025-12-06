const MIN_RATING = 1
const MAX_RATING = 5

export function isRatingValid(value: number) {
  if (typeof value !== 'number') return false
  if (!Number.isFinite(value)) return false
  return value >= MIN_RATING && value <= MAX_RATING
}

export const ratingConstants = {
  MIN_RATING,
  MAX_RATING,
}
