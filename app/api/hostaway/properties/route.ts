import { NextResponse } from 'next/server'
import { HOSTAWAY_PROPERTIES } from '@/lib/hostaway-mock-data'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const city = searchParams.get('city')
  const propertyType = searchParams.get('propertyType')
  const minPrice = searchParams.get('minPrice')
  const maxPrice = searchParams.get('maxPrice')
  const isActive = searchParams.get('isActive')
  const limit = parseInt(searchParams.get('limit') || '50', 10)
  const offset = parseInt(searchParams.get('offset') || '0', 10)

  try {
    let data = [...HOSTAWAY_PROPERTIES]

    // Apply filters
    if (city) {
      data = data.filter(p => p.city.toLowerCase().includes(city.toLowerCase()))
    }
    if (propertyType) {
      data = data.filter(p => p.propertyType === propertyType)
    }
    if (minPrice) {
      data = data.filter(p => p.basePrice >= Number(minPrice))
    }
    if (maxPrice) {
      data = data.filter(p => p.basePrice <= Number(maxPrice))
    }
    if (isActive !== null) {
      data = data.filter(p => p.isActive === (isActive === 'true'))
    }

    // Apply pagination
    const total = data.length
    const paginatedData = data.slice(offset, offset + limit)

    const response = {
      status: 'success',
      result: paginatedData,
      count: paginatedData.length,
      total,
      limit,
      offset,
      hasMore: offset + limit < total
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error fetching properties:', error)
    return NextResponse.json(
      { status: 'error', message: 'Failed to fetch properties' },
      { status: 500 }
    )
  }
}

// Create new property
export async function POST(request: Request) {
  try {
    const propertyData = await request.json()
    
    // Validate required fields
    const requiredFields = ['name', 'city', 'address', 'propertyType', 'bedrooms', 'bathrooms', 'maxGuests', 'basePrice']
    const missingFields = requiredFields.filter(field => !propertyData[field])
    
    if (missingFields.length > 0) {
      return NextResponse.json(
        { status: 'error', message: `Missing required fields: ${missingFields.join(', ')}` },
        { status: 400 }
      )
    }

    // Generate new property ID and Hostaway ID
    const newId = `p${HOSTAWAY_PROPERTIES.length + 1}`
    const newHostawayId = Math.max(...HOSTAWAY_PROPERTIES.map(p => p.hostawayId)) + 1

    const newProperty = {
      id: newId,
      hostawayId: newHostawayId,
      channelIds: propertyData.channelIds || ['direct'],
      currency: propertyData.currency || 'USD',
      timezone: propertyData.timezone || 'America/New_York',
      isActive: propertyData.isActive !== false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...propertyData
    }

    // In a real implementation, this would save to database
    // For now, we'll just return the created property
    
    return NextResponse.json({
      status: 'success',
      message: 'Property created successfully',
      result: newProperty
    }, { status: 201 })
  } catch (error) {
    console.error('Error creating property:', error)
    return NextResponse.json(
      { status: 'error', message: 'Failed to create property' },
      { status: 500 }
    )
  }
}
