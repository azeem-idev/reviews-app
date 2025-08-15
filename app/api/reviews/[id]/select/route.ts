import { NextResponse } from 'next/server'
import { updateReviewSelection } from '@/lib/storage'

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const { isSelected } = await request.json()

    // Update the review selection status using our storage system
    const success = updateReviewSelection(id, isSelected)

    if (!success) {
      return NextResponse.json(
        { status: 'error', message: 'Failed to update selection status' },
        { status: 500 }
      )
    }

    console.log(`Updated review ${id} selection status to ${isSelected}`)

    return NextResponse.json({
      status: 'success',
      message: `Review ${isSelected ? 'selected for' : 'removed from'} public display`,
      reviewId: id,
      isSelected
    })
  } catch (error) {
    console.error('Error updating review selection status:', error)
    return NextResponse.json(
      { status: 'error', message: 'Failed to update selection status' },
      { status: 500 }
    )
  }
}
