export type PsychologistAvailabilityModel = {
  weekDay: string
  timeSlots: string[]
}

export type PsychologistConsultationModel = {
  id: string
  scheduledAt: string
  status: string
  user: {
    id: string
    name: string
    avatar: string | null
  }
}

export type ShowPsychologistModel = {
  id: string
  name: string
  email: string | null
  phone: string
  crp: string
  avatar: string | null
  bio: string | null
  specialties: string[]
  pricePerSession: number
  availabilities: PsychologistAvailabilityModel[]
  consultations: PsychologistConsultationModel[]
  createdAt: string
}
