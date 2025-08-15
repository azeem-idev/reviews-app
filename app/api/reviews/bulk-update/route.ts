import { NextResponse } from 'next/server'
import { bulkUpdateSelections } from '@/lib/storage'

export async function PATCH(request: Request) {
  try {
    const { updates } = await request.json()

    if (!Array.isArray(updates)) {
      return NextResponse.json(
        { status: 'error', message: 'Updates must be an array' },
        { status: 400 }
      )
    }

    // Validate update format
    for (const update of updates) {
      if (!update.reviewId || typeof update.reviewId !== 'string') {
        return NextResponse.json(
          { status: 'error', message: 'Each update must have a valid reviewId' },
          { status: 400 }
        )
      }
    }

    // Apply bulk updates using our storage system
    const success = bulkUpdateSelections(updates)
    
    if (!success) {
      return NextResponse.json(
        { status: 'error', message: 'Failed to apply bulk updates' },
        { status: 500 }
      )
    }

    console.log(`Applied bulk updates to ${updates.length} reviews`)

    return NextResponse.json({
      status: 'success',
      message: `Successfully updated ${updates.length} reviews`,
      updatedCount: updates.length
    })
  } catch (error) {
    console.error('Error applying bulk updates:', error)
    return NextResponse.json(
      { status: 'error', message: 'Failed to apply bulk updates' },
      { status: 500 }
    )
  }
}
