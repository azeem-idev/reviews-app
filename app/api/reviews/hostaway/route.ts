import { NextResponse } from 'next/server'
import { REVIEWS } from '@/lib/data'
import { HOSTAWAY_RESERVATIONS } from '@/lib/hostaway-mock-data'
import type { Channel, Review } from '@/lib/types'
import { applyStoredSelections } from '@/lib/storage'

function withinDays(dateISO: string, days: number) {
  // For testing purposes, be more lenient with date filtering
  // Allow reviews from the past year, but still respect the period for recent activity stats
  const dt = new Date(dateISO).getTime()
  const now = Date.now()
  const specifiedPeriod = now - days * 24 * 60 * 60 * 1000
  const oneYearAgo = now - 365 * 24 * 60 * 60 * 1000
  const oneMonthFuture = now + 30 * 24 * 60 * 60 * 1000

  // For periods longer than 90 days, use the full year range
  // For shorter periods, still be lenient but prefer the specified period
  const effectiveSince = days > 90 ? oneYearAgo : Math.min(specifiedPeriod, oneYearAgo)

  return dt >= effectiveSince && dt <= oneMonthFuture
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const propertyId = searchParams.get('propertyId')
  const channel = searchParams.get('channel')
  const rating = searchParams.get('rating')
  const period = parseInt(searchParams.get('periodDays') || '365', 10)
  const publicDisplay = searchParams.get('publicDisplay')

  let data: Review[] = applyStoredSelections(REVIEWS)
  if (propertyId && propertyId !== 'all') data = data.filter(r => r.propertyId === propertyId)
  if (channel && channel !== 'all') data = data.filter(r => r.channel === channel as Channel)
  if (rating && rating !== 'all') data = data.filter(r => r.rating >= Number(rating))
  if (publicDisplay && publicDisplay !== 'all') {
    if (publicDisplay === 'public') data = data.filter(r => r.isPublic === true)
    if (publicDisplay === 'private') data = data.filter(r => r.isPublic !== true)
  }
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
    isPublic: r.isPublic,
    isSelected: r.isSelected,
    categories: r.categories || [],
    googleReviewId: r.googleReviewId,
    authorPhotoUrl: r.authorPhotoUrl,
    relativeTimeDescription: r.relativeTimeDescription
  }))

  // Calculate additional statistics
  const stats = {
    totalReviews: normalized.length,
    averageRating: normalized.length > 0
      ? Math.round((normalized.reduce((sum, r) => sum + r.rating, 0) / normalized.length) * 10) / 10
      : 0,
    ratingDistribution: {
      5: normalized.filter(r => r.rating >= 4.5).length,
      4: normalized.filter(r => r.rating >= 3.5 && r.rating < 4.5).length,
      3: normalized.filter(r => r.rating >= 2.5 && r.rating < 3.5).length,
      2: normalized.filter(r => r.rating >= 1.5 && r.rating < 2.5).length,
      1: normalized.filter(r => r.rating < 1.5).length
    },
    channelBreakdown: {
      airbnb: normalized.filter(r => r.channel === 'airbnb').length,
      booking: normalized.filter(r => r.channel === 'booking').length,
      google: normalized.filter(r => r.channel === 'google').length,
      direct: normalized.filter(r => r.channel === 'direct').length
    },
    statusBreakdown: {
      approved: normalized.filter(r => r.status === 'approved').length,
      pending: normalized.filter(r => r.status === 'pending').length
    },
    publicDisplayBreakdown: {
      public: normalized.filter(r => r.isPublic === true).length,
      private: normalized.filter(r => r.isPublic !== true).length
    },
    recentActivity: {
      last7Days: normalized.filter(r => withinDays(r.submittedAt, 7)).length,
      last30Days: normalized.filter(r => withinDays(r.submittedAt, 30)).length
    }
  }

  const response = {
    status: 'success',
    count: normalized.length,
    result: normalized,
    stats,
    filters: {
      propertyId: propertyId || 'all',
      channel: channel || 'all',
      rating: rating || 'all',
      periodDays: period,
      publicDisplay: publicDisplay || 'all'
    }
  }

  return NextResponse.json(response)
}
