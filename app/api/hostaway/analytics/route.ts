import { NextResponse } from 'next/server'
import { HOSTAWAY_ANALYTICS, HOSTAWAY_PROPERTIES, HOSTAWAY_RESERVATIONS } from '@/lib/hostaway-mock-data'
import { REVIEWS } from '@/lib/data'

function calculatePeriodAnalytics(propertyId: string, period: string) {
  const property = HOSTAWAY_PROPERTIES.find(p => p.id === propertyId)
  if (!property) return null

  // Filter reservations for the period
  const reservations = HOSTAWAY_RESERVATIONS.filter(r => r.propertyId === propertyId)
  const reviews = REVIEWS.filter(r => r.propertyId === propertyId && r.status === 'approved')

  // Calculate metrics
  const totalReservations = reservations.length
  const totalRevenue = reservations.reduce((sum, r) => sum + r.totalPrice, 0)
  const averageRating = reviews.length > 0 
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length 
    : 0
  const totalReviews = reviews.length
  const averageDailyRate = totalReservations > 0 ? totalRevenue / totalReservations : property.basePrice

  // Mock occupancy rate calculation (in real app, this would be based on calendar data)
  const occupancyRate = Math.min(0.95, Math.max(0.3, (totalReservations * 3) / 30))
  
  // Mock response rate (percentage of inquiries responded to)
  const responseRate = Math.min(1, Math.max(0.7, 0.8 + (Math.random() * 0.2)))

  return {
    propertyId,
    period,
    totalReservations,
    totalRevenue: Math.round(totalRevenue * 100) / 100,
    averageRating: Math.round(averageRating * 10) / 10,
    occupancyRate: Math.round(occupancyRate * 100) / 100,
    totalReviews,
    responseRate: Math.round(responseRate * 100) / 100,
    averageDailyRate: Math.round(averageDailyRate * 100) / 100
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const propertyId = searchParams.get('propertyId')
  const period = searchParams.get('period') || '2025-01'
  const metric = searchParams.get('metric') // specific metric to return
  const compare = searchParams.get('compare') === 'true' // compare with previous period

  try {
    let data = [...HOSTAWAY_ANALYTICS]

    // Filter by property if specified
    if (propertyId && propertyId !== 'all') {
      // Calculate real-time analytics for the specific property
      const analytics = calculatePeriodAnalytics(propertyId, period)
      if (!analytics) {
        return NextResponse.json(
          { status: 'error', message: 'Property not found' },
          { status: 404 }
        )
      }
      data = [analytics]
    } else {
      // Return analytics for all properties
      data = HOSTAWAY_PROPERTIES.map(p => 
        calculatePeriodAnalytics(p.id, period)
      ).filter(Boolean) as typeof HOSTAWAY_ANALYTICS
    }

    // Filter by specific metric if requested
    if (metric) {
      const validMetrics = ['totalReservations', 'totalRevenue', 'averageRating', 'occupancyRate', 'totalReviews', 'responseRate', 'averageDailyRate']
      if (!validMetrics.includes(metric)) {
        return NextResponse.json(
          { status: 'error', message: `Invalid metric. Must be one of: ${validMetrics.join(', ')}` },
          { status: 400 }
        )
      }
    }

    // Calculate portfolio-wide summary
    const summary = {
      totalProperties: data.length,
      totalReservations: data.reduce((sum, d) => sum + d.totalReservations, 0),
      totalRevenue: Math.round(data.reduce((sum, d) => sum + d.totalRevenue, 0) * 100) / 100,
      averageRating: data.length > 0 
        ? Math.round((data.reduce((sum, d) => sum + d.averageRating, 0) / data.length) * 10) / 10 
        : 0,
      averageOccupancyRate: data.length > 0 
        ? Math.round((data.reduce((sum, d) => sum + d.occupancyRate, 0) / data.length) * 100) / 100 
        : 0,
      totalReviews: data.reduce((sum, d) => sum + d.totalReviews, 0),
      averageResponseRate: data.length > 0 
        ? Math.round((data.reduce((sum, d) => sum + d.responseRate, 0) / data.length) * 100) / 100 
        : 0,
      averageDailyRate: data.length > 0 
        ? Math.round((data.reduce((sum, d) => sum + d.averageDailyRate, 0) / data.length) * 100) / 100 
        : 0
    }

    // Add comparison data if requested
    let comparison = null
    if (compare) {
      // Mock previous period data (in real app, this would query historical data)
      const previousPeriodMultiplier = 0.85 + (Math.random() * 0.3) // Random variation between 85-115%
      comparison = {
        period: '2024-12', // Previous month
        summary: {
          totalReservations: Math.round(summary.totalReservations * previousPeriodMultiplier),
          totalRevenue: Math.round(summary.totalRevenue * previousPeriodMultiplier * 100) / 100,
          averageRating: Math.max(3, Math.min(5, summary.averageRating + (Math.random() - 0.5) * 0.4)),
          averageOccupancyRate: Math.max(0.2, Math.min(0.95, summary.averageOccupancyRate * previousPeriodMultiplier))
        }
      }
    }

    const response = {
      status: 'success',
      result: data,
      period,
      summary,
      comparison,
      count: data.length
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error fetching analytics:', error)
    return NextResponse.json(
      { status: 'error', message: 'Failed to fetch analytics' },
      { status: 500 }
    )
  }
}

// Get revenue trends
export async function POST(request: Request) {
  try {
    const { propertyIds, startDate, endDate, groupBy } = await request.json()
    
    // Mock revenue trend data
    const trends = []
    const start = new Date(startDate || '2024-01-01')
    const end = new Date(endDate || '2025-01-31')
    const grouping = groupBy || 'month'
    
    // Generate mock trend data
    let current = new Date(start)
    while (current <= end) {
      const periodKey = grouping === 'month' 
        ? `${current.getFullYear()}-${String(current.getMonth() + 1).padStart(2, '0')}`
        : current.toISOString().split('T')[0]
      
      const baseRevenue = 2000 + (Math.random() * 1000)
      const seasonalMultiplier = Math.sin((current.getMonth() / 12) * Math.PI * 2) * 0.3 + 1
      
      trends.push({
        period: periodKey,
        revenue: Math.round(baseRevenue * seasonalMultiplier * 100) / 100,
        reservations: Math.round(5 + (Math.random() * 10)),
        occupancyRate: Math.round((0.6 + (Math.random() * 0.3)) * 100) / 100
      })
      
      if (grouping === 'month') {
        current.setMonth(current.getMonth() + 1)
      } else {
        current.setDate(current.getDate() + 1)
      }
    }
    
    return NextResponse.json({
      status: 'success',
      result: trends,
      groupBy: grouping,
      startDate,
      endDate
    })
  } catch (error) {
    console.error('Error generating revenue trends:', error)
    return NextResponse.json(
      { status: 'error', message: 'Failed to generate revenue trends' },
      { status: 500 }
    )
  }
}
