import { NextResponse } from 'next/server'
import { HOSTAWAY_RESERVATIONS } from '@/lib/hostaway-mock-data'

function isDateInRange(dateStr: string, startDate?: string, endDate?: string): boolean {
  const date = new Date(dateStr)
  const start = startDate ? new Date(startDate) : null
  const end = endDate ? new Date(endDate) : null
  
  if (start && date < start) return false
  if (end && date > end) return false
  return true
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const propertyId = searchParams.get('propertyId')
  const status = searchParams.get('status')
  const channel = searchParams.get('channel')
  const startDate = searchParams.get('startDate')
  const endDate = searchParams.get('endDate')
  const guestEmail = searchParams.get('guestEmail')
  const limit = parseInt(searchParams.get('limit') || '50', 10)
  const offset = parseInt(searchParams.get('offset') || '0', 10)

  try {
    let data = [...HOSTAWAY_RESERVATIONS]

    // Apply filters
    if (propertyId && propertyId !== 'all') {
      data = data.filter(r => r.propertyId === propertyId)
    }
    if (status && status !== 'all') {
      data = data.filter(r => r.status === status)
    }
    if (channel && channel !== 'all') {
      data = data.filter(r => r.channel === channel)
    }
    if (guestEmail) {
      data = data.filter(r => r.guestEmail.toLowerCase().includes(guestEmail.toLowerCase()))
    }
    if (startDate || endDate) {
      data = data.filter(r => isDateInRange(r.checkInDate, startDate || undefined, endDate || undefined))
    }

    // Sort by creation date (newest first)
    data.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

    // Apply pagination
    const total = data.length
    const paginatedData = data.slice(offset, offset + limit)

    // Calculate summary statistics
    const totalRevenue = data.reduce((sum, r) => sum + r.totalPrice, 0)
    const averageBookingValue = data.length > 0 ? totalRevenue / data.length : 0
    const statusCounts = data.reduce((acc, r) => {
      acc[r.status] = (acc[r.status] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    const response = {
      status: 'success',
      result: paginatedData,
      count: paginatedData.length,
      total,
      limit,
      offset,
      hasMore: offset + limit < total,
      summary: {
        totalRevenue,
        averageBookingValue: Math.round(averageBookingValue * 100) / 100,
        statusCounts
      }
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error fetching reservations:', error)
    return NextResponse.json(
      { status: 'error', message: 'Failed to fetch reservations' },
      { status: 500 }
    )
  }
}

// Create new reservation
export async function POST(request: Request) {
  try {
    const reservationData = await request.json()
    
    // Validate required fields
    const requiredFields = ['propertyId', 'guestName', 'guestEmail', 'checkInDate', 'checkOutDate', 'totalPrice', 'channel']
    const missingFields = requiredFields.filter(field => !reservationData[field])
    
    if (missingFields.length > 0) {
      return NextResponse.json(
        { status: 'error', message: `Missing required fields: ${missingFields.join(', ')}` },
        { status: 400 }
      )
    }

    // Validate dates
    const checkIn = new Date(reservationData.checkInDate)
    const checkOut = new Date(reservationData.checkOutDate)
    
    if (checkIn >= checkOut) {
      return NextResponse.json(
        { status: 'error', message: 'Check-out date must be after check-in date' },
        { status: 400 }
      )
    }

    // Generate new reservation ID
    const newId = Math.max(...HOSTAWAY_RESERVATIONS.map(r => r.id)) + 1

    const newReservation = {
      id: newId,
      currency: reservationData.currency || 'USD',
      status: reservationData.status || 'confirmed',
      createdAt: new Date().toISOString(),
      ...reservationData
    }

    // In a real implementation, this would save to database
    // For now, we'll just return the created reservation
    
    return NextResponse.json({
      status: 'success',
      message: 'Reservation created successfully',
      result: newReservation
    }, { status: 201 })
  } catch (error) {
    console.error('Error creating reservation:', error)
    return NextResponse.json(
      { status: 'error', message: 'Failed to create reservation' },
      { status: 500 }
    )
  }
}

// Update reservation status
export async function PATCH(request: Request) {
  try {
    const { id, status, ...updateData } = await request.json()
    
    if (!id) {
      return NextResponse.json(
        { status: 'error', message: 'Reservation ID is required' },
        { status: 400 }
      )
    }

    const validStatuses = ['confirmed', 'cancelled', 'completed']
    if (status && !validStatuses.includes(status)) {
      return NextResponse.json(
        { status: 'error', message: `Invalid status. Must be one of: ${validStatuses.join(', ')}` },
        { status: 400 }
      )
    }

    // In a real implementation, this would update the database
    const mockUpdatedReservation = {
      id,
      status,
      updatedAt: new Date().toISOString(),
      ...updateData
    }
    
    return NextResponse.json({
      status: 'success',
      message: 'Reservation updated successfully',
      result: mockUpdatedReservation
    })
  } catch (error) {
    console.error('Error updating reservation:', error)
    return NextResponse.json(
      { status: 'error', message: 'Failed to update reservation' },
      { status: 500 }
    )
  }
}
