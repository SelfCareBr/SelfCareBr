export type PsychologistModel = {
  id: string
  name: string
  avatar: string | null
  crp: string
  bio: string | null
  specialties: string[]
  pricePerSession: number
  ratingAverage: number
  ratingCount: number
  createdAt: string
}
