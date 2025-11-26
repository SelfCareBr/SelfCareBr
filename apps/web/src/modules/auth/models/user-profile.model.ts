export type UserProfileModel = {
  id: string
  name: string
  phone: string
  birthday: string | null
  email: string | null
  avatar: string | null
  subscriptions: PlanSubscriptionsModel[]
  city: {
    id: string
    name: string
    stateName: string
    stateCode: string
    countryName: string
    countryCode: string
    coordinate: {
      latitude: number
      longitude: number
    }
  }
}

type PlanSubscriptionsModel = {
  id: string
  name: string
  icon: string | null
  countryCode: string
  amount: number
  period: string
  createdByUserId: string
  createdAt: string
  updatedAt: string
  deletedAt: string | null
}

export type UserProfileSubscription = UserProfileModel['subscriptions'][number]
