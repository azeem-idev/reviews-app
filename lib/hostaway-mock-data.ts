import type { Property, Review } from './types'

// Extended property data with Hostaway-specific fields
export interface HostawayProperty extends Property {
  hostawayId: number
  propertyType: 'apartment' | 'house' | 'villa' | 'cabin' | 'studio' | 'penthouse'
  bedrooms: number
  bathrooms: number
  maxGuests: number
  basePrice: number
  currency: string
  timezone: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

// Extended review data with Hostaway-specific fields
export interface HostawayReview extends Review {
  hostawayReviewId?: number
  reservationId?: number
  checkInDate?: string
  checkOutDate?: string
  guestEmail?: string
  guestCountry?: string
  responseFromHost?: string
  responseDate?: string
  isPublic: boolean
  source: 'airbnb' | 'booking' | 'vrbo' | 'direct' | 'google'
}

// Mock Hostaway Properties with extended data
export const HOSTAWAY_PROPERTIES: HostawayProperty[] = [
  {
    id: 'p1', name: 'Downtown Loft A', city: 'New York', address: '123 Main St', 
    channelIds: ['airbnb', 'booking', 'google'], googlePlaceId: 'ChIJN1t_tDeuEmsRUsoyG83frY4',
    hostawayId: 12345, propertyType: 'apartment', bedrooms: 2, bathrooms: 2, maxGuests: 4,
    basePrice: 250, currency: 'USD', timezone: 'America/New_York', isActive: true,
    createdAt: '2023-06-15T10:00:00Z', updatedAt: '2025-01-10T14:30:00Z'
  },
  {
    id: 'p2', name: 'Riverside Studio B', city: 'San Francisco', address: '42 River Rd',
    channelIds: ['booking', 'google'], googlePlaceId: 'ChIJIQBpAG2ahYAR_6128GcTUEo',
    hostawayId: 12346, propertyType: 'studio', bedrooms: 1, bathrooms: 1, maxGuests: 2,
    basePrice: 180, currency: 'USD', timezone: 'America/Los_Angeles', isActive: true,
    createdAt: '2023-07-20T12:00:00Z', updatedAt: '2025-01-08T16:45:00Z'
  },
  {
    id: 'p3', name: 'Old Town Suite C', city: 'Chicago', address: '77 Oak Ave',
    channelIds: ['airbnb', 'google'], googlePlaceId: 'ChIJ7cv00DwsDogRAMDACa2m4K8',
    hostawayId: 12347, propertyType: 'apartment', bedrooms: 1, bathrooms: 1, maxGuests: 3,
    basePrice: 160, currency: 'USD', timezone: 'America/Chicago', isActive: true,
    createdAt: '2023-08-10T09:30:00Z', updatedAt: '2025-01-12T11:20:00Z'
  },
  {
    id: 'p4', name: 'Beachfront Villa D', city: 'Miami', address: '88 Ocean Drive',
    channelIds: ['airbnb', 'booking', 'direct'], googlePlaceId: 'ChIJEcHIDqKw2YgRZU-t3XHylv8',
    hostawayId: 12348, propertyType: 'villa', bedrooms: 4, bathrooms: 3, maxGuests: 8,
    basePrice: 450, currency: 'USD', timezone: 'America/New_York', isActive: true,
    createdAt: '2023-05-05T14:15:00Z', updatedAt: '2025-01-14T09:10:00Z'
  },
  {
    id: 'p5', name: 'Mountain Cabin E', city: 'Denver', address: '456 Pine Trail',
    channelIds: ['airbnb', 'direct'], googlePlaceId: 'ChIJzxcfI6qAa4cR1jaKJ_j0jhE',
    hostawayId: 12349, propertyType: 'cabin', bedrooms: 3, bathrooms: 2, maxGuests: 6,
    basePrice: 220, currency: 'USD', timezone: 'America/Denver', isActive: true,
    createdAt: '2023-09-12T16:45:00Z', updatedAt: '2025-01-11T13:25:00Z'
  },
  {
    id: 'p6', name: 'Urban Penthouse F', city: 'Los Angeles', address: '789 Sunset Blvd',
    channelIds: ['booking', 'google', 'direct'], googlePlaceId: 'ChIJE9on3F3HwoAR9AhGJW_fL-I',
    hostawayId: 12350, propertyType: 'penthouse', bedrooms: 3, bathrooms: 2, maxGuests: 6,
    basePrice: 380, currency: 'USD', timezone: 'America/Los_Angeles', isActive: true,
    createdAt: '2023-04-18T11:30:00Z', updatedAt: '2025-01-13T15:40:00Z'
  },
  {
    id: 'p7', name: 'Historic Brownstone G', city: 'Boston', address: '321 Beacon St',
    channelIds: ['airbnb', 'booking'], googlePlaceId: 'ChIJGzE-4iVw44kRoOhiASS_fHg',
    hostawayId: 12351, propertyType: 'house', bedrooms: 3, bathrooms: 2, maxGuests: 5,
    basePrice: 280, currency: 'USD', timezone: 'America/New_York', isActive: true,
    createdAt: '2023-10-22T08:20:00Z', updatedAt: '2025-01-09T12:15:00Z'
  },
  {
    id: 'p8', name: 'Desert Retreat H', city: 'Phoenix', address: '654 Cactus Way',
    channelIds: ['direct', 'google'], googlePlaceId: 'ChIJa_8nMndKK4cRuQkVcL_0VLs',
    hostawayId: 12352, propertyType: 'house', bedrooms: 2, bathrooms: 2, maxGuests: 4,
    basePrice: 190, currency: 'USD', timezone: 'America/Phoenix', isActive: true,
    createdAt: '2023-11-08T13:50:00Z', updatedAt: '2025-01-07T10:30:00Z'
  }
]

// Mock reservation data
export interface HostawayReservation {
  id: number
  propertyId: string
  guestName: string
  guestEmail: string
  checkInDate: string
  checkOutDate: string
  totalPrice: number
  currency: string
  status: 'confirmed' | 'cancelled' | 'completed'
  channel: 'airbnb' | 'booking' | 'direct' | 'vrbo'
  createdAt: string
}

export const HOSTAWAY_RESERVATIONS: HostawayReservation[] = [
  {
    id: 789001, propertyId: 'p1', guestName: 'Sarah Johnson', guestEmail: 'sarah.j@email.com',
    checkInDate: '2025-01-14', checkOutDate: '2025-01-17', totalPrice: 750, currency: 'USD',
    status: 'completed', channel: 'airbnb', createdAt: '2025-01-10T09:00:00Z'
  },
  {
    id: 789002, propertyId: 'p4', guestName: 'Emma Rodriguez', guestEmail: 'emma.r@email.com',
    checkInDate: '2025-01-12', checkOutDate: '2025-01-15', totalPrice: 1350, currency: 'USD',
    status: 'completed', channel: 'booking', createdAt: '2025-01-08T14:30:00Z'
  },
  {
    id: 789003, propertyId: 'p5', guestName: 'James Wilson', guestEmail: 'james.w@email.com',
    checkInDate: '2025-01-10', checkOutDate: '2025-01-13', totalPrice: 660, currency: 'USD',
    status: 'completed', channel: 'airbnb', createdAt: '2025-01-06T11:15:00Z'
  },
  {
    id: 789004, propertyId: 'p6', guestName: 'Lisa Park', guestEmail: 'lisa.p@email.com',
    checkInDate: '2025-01-09', checkOutDate: '2025-01-12', totalPrice: 1140, currency: 'USD',
    status: 'completed', channel: 'direct', createdAt: '2025-01-05T16:20:00Z'
  },
  {
    id: 789005, propertyId: 'p2', guestName: 'Mike Chen', guestEmail: 'mike.c@email.com',
    checkInDate: '2025-01-20', checkOutDate: '2025-01-23', totalPrice: 540, currency: 'USD',
    status: 'confirmed', channel: 'booking', createdAt: '2025-01-15T10:45:00Z'
  }
]

// Analytics data
export interface HostawayAnalytics {
  propertyId: string
  period: string
  totalReservations: number
  totalRevenue: number
  averageRating: number
  occupancyRate: number
  totalReviews: number
  responseRate: number
  averageDailyRate: number
}

export const HOSTAWAY_ANALYTICS: HostawayAnalytics[] = [
  {
    propertyId: 'p1', period: '2025-01', totalReservations: 8, totalRevenue: 2100,
    averageRating: 4.6, occupancyRate: 0.85, totalReviews: 6, responseRate: 0.95, averageDailyRate: 262
  },
  {
    propertyId: 'p2', period: '2025-01', totalReservations: 5, totalRevenue: 950,
    averageRating: 4.3, occupancyRate: 0.72, totalReviews: 4, responseRate: 0.88, averageDailyRate: 190
  },
  {
    propertyId: 'p3', period: '2025-01', totalReservations: 6, totalRevenue: 1020,
    averageRating: 4.4, occupancyRate: 0.78, totalReviews: 3, responseRate: 0.92, averageDailyRate: 170
  },
  {
    propertyId: 'p4', period: '2025-01', totalReservations: 4, totalRevenue: 1890,
    averageRating: 4.8, occupancyRate: 0.68, totalReviews: 5, responseRate: 0.98, averageDailyRate: 472
  },
  {
    propertyId: 'p5', period: '2025-01', totalReservations: 7, totalRevenue: 1610,
    averageRating: 4.7, occupancyRate: 0.81, totalReviews: 4, responseRate: 0.94, averageDailyRate: 230
  }
]
