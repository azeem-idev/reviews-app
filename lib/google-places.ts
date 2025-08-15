import type { Review } from './types'

// Google Places API types
interface GooglePlaceReview {
  author_name: string
  author_url?: string
  language?: string
  profile_photo_url?: string
  rating: number
  relative_time_description: string
  text: string
  time: number
}

interface GooglePlaceDetailsResponse {
  result: {
    place_id: string
    name: string
    rating?: number
    user_ratings_total?: number
    reviews?: GooglePlaceReview[]
  }
  status: string
}

export class GooglePlacesService {
  private apiKey: string
  private baseUrl = 'https://maps.googleapis.com/maps/api/place'

  constructor(apiKey: string) {
    this.apiKey = apiKey
  }

  /**
   * Fetch place details including reviews from Google Places API
   */
  async getPlaceDetails(placeId: string, fields: string[] = ['reviews', 'rating', 'user_ratings_total']): Promise<GooglePlaceDetailsResponse> {
    const fieldsParam = fields.join(',')
    const url = `${this.baseUrl}/details/json?place_id=${placeId}&fields=${fieldsParam}&key=${this.apiKey}`

    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`Google Places API error: ${response.status} ${response.statusText}`)
    }

    const data = await response.json()
    
    if (data.status !== 'OK') {
      throw new Error(`Google Places API returned status: ${data.status}`)
    }

    return data
  }

  /**
   * Convert Google Place review to our Review format
   */
  convertGoogleReviewToReview(googleReview: GooglePlaceReview, propertyId: string): Review {
    return {
      id: `google_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      guestName: googleReview.author_name,
      channel: 'google',
      propertyId,
      rating: googleReview.rating,
      text: googleReview.text,
      submittedAt: new Date(googleReview.time * 1000).toISOString(),
      status: 'approved', // Google reviews are typically pre-approved
      googleReviewId: `${googleReview.time}_${googleReview.author_name.replace(/\s+/g, '_')}`,
      authorPhotoUrl: googleReview.profile_photo_url,
      relativeTimeDescription: googleReview.relative_time_description
    }
  }

  /**
   * Fetch and convert all reviews for a place
   */
  async getReviewsForPlace(placeId: string, propertyId: string): Promise<Review[]> {
    try {
      const placeDetails = await this.getPlaceDetails(placeId)
      
      if (!placeDetails.result.reviews) {
        return []
      }

      return placeDetails.result.reviews.map(review => 
        this.convertGoogleReviewToReview(review, propertyId)
      )
    } catch (error) {
      console.error(`Error fetching reviews for place ${placeId}:`, error)
      throw error
    }
  }

  /**
   * Search for a place by text query (useful for finding place IDs)
   */
  async searchPlaces(query: string): Promise<any> {
    const url = `${this.baseUrl}/textsearch/json?query=${encodeURIComponent(query)}&key=${this.apiKey}`

    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`Google Places API error: ${response.status} ${response.statusText}`)
    }

    const data = await response.json()
    
    if (data.status !== 'OK') {
      throw new Error(`Google Places API returned status: ${data.status}`)
    }

    return data
  }
}

// Utility function to get Google Places service instance
export function getGooglePlacesService(): GooglePlacesService | null {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY
  
  if (!apiKey) {
    console.warn('Google Places API key not found in environment variables')
    return null
  }

  return new GooglePlacesService(apiKey)
}

// Mock data for development/testing when API key is not available
export const mockGoogleReviews: GooglePlaceReview[] = [
  {
    author_name: "Jennifer Martinez",
    profile_photo_url: "https://lh3.googleusercontent.com/a-/ALV-UjWxyz123",
    rating: 5,
    relative_time_description: "2 days ago",
    text: "Exceptional location in the heart of downtown! The loft was spotless and the host was incredibly responsive. Perfect for business travelers.",
    time: 1705251600
  },
  {
    author_name: "David Kim",
    profile_photo_url: "https://lh3.googleusercontent.com/a-/ALV-UjXabc456",
    rating: 4,
    relative_time_description: "1 week ago",
    text: "Beautiful river views and very peaceful. Great amenities and easy check-in process.",
    time: 1704905400
  },
  {
    author_name: "Lisa Thompson",
    profile_photo_url: "https://lh3.googleusercontent.com/a-/ALV-UjYdef789",
    rating: 5,
    relative_time_description: "2 weeks ago",
    text: "Great location for exploring Chicago. The suite was comfortable and well-equipped.",
    time: 1704300600
  }
]
