import { NextResponse } from 'next/server'
import { updateReviewPublicStatus } from '@/lib/storage'

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const { isPublic } = await request.json()

    // Update the review public status using our storage system
    const success = updateReviewPublicStatus(id, isPublic)

    if (!success) {
      return NextResponse.json(
        { status: 'error', message: 'Failed to update public status' },
        { status: 500 }
      )
    }

    console.log(`Updated review ${id} public status to ${isPublic}`)

    return NextResponse.json({
      status: 'success',
      message: `Review ${isPublic ? 'added to' : 'removed from'} public display`,
      reviewId: id,
      isPublic
    })
  } catch (error) {
    console.error('Error updating review public status:', error)
    return NextResponse.json(
      { status: 'error', message: 'Failed to update public display status' },
      { status: 500 }
    )
  }
}
