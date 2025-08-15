import { NextResponse } from 'next/server'
import { updateReviewApprovalStatus } from '@/lib/storage'

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const { status } = await request.json()

    // Validate status
    if (status !== 'approved' && status !== 'pending') {
      return NextResponse.json(
        { status: 'error', message: 'Status must be "approved" or "pending"' },
        { status: 400 }
      )
    }

    // Update the review approval status using our storage system
    const success = updateReviewApprovalStatus(id, status)
    
    if (!success) {
      return NextResponse.json(
        { status: 'error', message: 'Failed to update approval status' },
        { status: 500 }
      )
    }

    console.log(`Updated review ${id} approval status to ${status}`)

    return NextResponse.json({
      status: 'success',
      message: `Review ${status}`,
      reviewId: id,
      approvalStatus: status
    })
  } catch (error) {
    console.error('Error updating review approval status:', error)
    return NextResponse.json(
      { status: 'error', message: 'Failed to update approval status' },
      { status: 500 }
    )
  }
}
