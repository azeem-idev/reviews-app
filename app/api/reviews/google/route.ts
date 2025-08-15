import { NextResponse } from 'next/server'
import { REVIEWS, PROPERTIES } from '@/lib/data'
import type { Channel, Review } from '@/lib/types'
import { getGooglePlacesService, mockGoogleReviews } from '@/lib/google-places'

function withinDays(dateISO: string, days: number) {
  const dt = new Date(dateISO).getTime()
  const since = Date.now() - days * 24 * 60 * 60 * 1000
  return dt >= since
}

// Function to fetch Google reviews (real API or mock data)
async function fetchGoogleReviews(placeId: string, propertyId: string): Promise<Review[]> {
  const googleService = getGooglePlacesService()

  if (googleService) {
    try {
      return await googleService.getReviewsForPlace(placeId, propertyId)
    } catch (error) {
      console.error('Error fetching from Google Places API, falling back to mock data:', error)
    }
  }

  // Fallback to mock data or existing reviews
  return REVIEWS.filter(r => r.channel === 'google' && r.propertyId === propertyId)
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const propertyId = searchParams.get('propertyId')
  const channel = searchParams.get('channel')
  const rating = searchParams.get('rating')
  const period = parseInt(searchParams.get('periodDays') || '365', 10)
  const refresh = searchParams.get('refresh') === 'true'

  try {
    let data: Review[] = []

    if (refresh && propertyId && propertyId !== 'all') {
      // Fetch fresh data from Google Places API
      const property = PROPERTIES.find(p => p.id === propertyId)
      if (property?.googlePlaceId) {
        const googleReviews = await fetchGoogleReviews(property.googlePlaceId, propertyId)
        data = googleReviews
      }
    } else {
      // Use cached/mock data
      data = REVIEWS.filter(r => r.channel === 'google')
    }

    // Apply filters
    if (propertyId && propertyId !== 'all') data = data.filter(r => r.propertyId === propertyId)
    if (channel && channel !== 'all') data = data.filter(r => r.channel === channel as Channel)
    if (rating && rating !== 'all') data = data.filter(r => r.rating >= Number(rating))
    if (!Number.isNaN(period)) data = data.filter(r => withinDays(r.submittedAt, period))

    const normalized = data.map(r => ({
      id: r.id,
      propertyId: r.propertyId,
      guestName: r.guestName,
      channel: r.channel,
      rating: r.rating,
      text: r.text,
      submittedAt: r.submittedAt,
      status: r.status,
      categories: r.categories || [],
      googleReviewId: r.googleReviewId,
      authorPhotoUrl: r.authorPhotoUrl,
      relativeTimeDescription: r.relativeTimeDescription
    }))

    return NextResponse.json({ 
      status: 'success', 
      count: normalized.length, 
      result: normalized,
      source: refresh ? 'google_api' : 'cached'
    })
  } catch (error) {
    console.error('Error fetching Google reviews:', error)
    return NextResponse.json(
      { status: 'error', message: 'Failed to fetch Google reviews' },
      { status: 500 }
    )
  }
}

// Function to sync reviews from Google Places API (for future implementation)
export async function POST(request: Request) {
  try {
    const { propertyId } = await request.json()
    
    if (!propertyId) {
      return NextResponse.json(
        { status: 'error', message: 'Property ID is required' },
        { status: 400 }
      )
    }

    const property = PROPERTIES.find(p => p.id === propertyId)
    if (!property?.googlePlaceId) {
      return NextResponse.json(
        { status: 'error', message: 'Google Place ID not found for this property' },
        { status: 404 }
      )
    }

    // In a real implementation, this would:
    // 1. Call Google Places API to fetch latest reviews
    // 2. Process and normalize the data
    // 3. Store in database
    // 4. Return the synced reviews

    const mockSyncResult = {
      status: 'success',
      message: 'Reviews synced successfully',
      synced: 3,
      new: 1,
      updated: 2
    }

    return NextResponse.json(mockSyncResult)
  } catch (error) {
    console.error('Error syncing Google reviews:', error)
    return NextResponse.json(
      { status: 'error', message: 'Failed to sync Google reviews' },
      { status: 500 }
    )
  }
}
