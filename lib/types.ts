export type Channel = 'airbnb' | 'booking' | 'direct' | 'google'
export type ReviewStatus = 'approved' | 'pending'

export interface Property {
  id: string
  name: string
  city: string
  address: string
  channelIds: Channel[]
  googlePlaceId?: string
}

export interface Review {
  id: string
  guestName: string
  channel: Channel
  propertyId: string
  rating: number
  text: string
  submittedAt: string
  status: ReviewStatus
  isPublic?: boolean
  isSelected?: boolean
  categories?: { category: string; rating: number }[]
  googleReviewId?: string
  authorPhotoUrl?: string
  relativeTimeDescription?: string
}
