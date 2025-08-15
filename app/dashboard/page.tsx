'use client'
import useSWR from 'swr'
import { useMemo, useState } from 'react'
import Link from 'next/link'
import { HOSTAWAY_PROPERTIES } from '@/lib/hostaway-mock-data'
import type { Channel } from '@/lib/types'
import { Stars } from '@/components/Stars'
import { GoogleReviewsSync } from '@/components/GoogleReviewsSync'

type Review = {
  id: string
  guestName: string
  propertyId: string
  channel: Channel
  rating: number
  text: string
  submittedAt: string
  status: 'approved' | 'pending'
  isPublic?: boolean
  isSelected?: boolean
  categories?: { category: string; rating: number }[]
  googleReviewId?: string
  authorPhotoUrl?: string
  relativeTimeDescription?: string
}

const fetcher = (url: string) => fetch(url).then(r => r.json())

export default function Dashboard() {
  const [filters, setFilters] = useState({ propertyId: 'all', rating: 'all', channel: 'all', period: '30' })
  const query = new URLSearchParams({
    propertyId: filters.propertyId,
    channel: filters.channel,
    rating: filters.rating,
    periodDays: filters.period
  }).toString()
  const { data, mutate, error } = useSWR<{ status: string; count: number; result: Review[] }>(`/api/reviews/hostaway?${query}`, fetcher)
  const reviews = data?.result ?? []



  const averageRating = useMemo(() => {
    if (!reviews.length) return 0
    const avg = reviews.reduce((a, r) => a + r.rating, 0) / reviews.length
    return Math.round(avg * 10) / 10
  }, [reviews])

  const approved = useMemo(() => reviews.filter(r => r.status === 'approved').length, [reviews])
  const pending = useMemo(() => reviews.filter(r => r.status === 'pending').length, [reviews])
  const selectedForPublic = useMemo(() => reviews.filter(r => r.isSelected === true).length, [reviews])

  // Function to toggle review selection for public display
  const toggleReviewSelection = async (reviewId: string, currentStatus: boolean) => {
    try {
      const response = await fetch(`/api/reviews/${reviewId}/select`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ isSelected: !currentStatus }),
      })

      if (response.ok) {
        // Refresh the data to reflect the changes
        mutate()
      } else {
        console.error('Failed to update review selection')
      }
    } catch (error) {
      console.error('Error updating review selection:', error)
    }
  }

  // Function to approve a review
  const approveReview = async (reviewId: string) => {
    try {
      const response = await fetch(`/api/reviews/${reviewId}/approve`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: 'approved' }),
      })

      if (response.ok) {
        // Refresh the data to reflect the changes
        mutate()
      } else {
        console.error('Failed to approve review')
      }
    } catch (error) {
      console.error('Error approving review:', error)
    }
  }


  // Show loading state
  if (!data && !error) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-semibold">Review Manager Dashboard</h1>
          <p className="text-gray-500 mt-1">Loading reviews...</p>
        </div>
        <div className="card p-8 text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-4 text-gray-600">Fetching reviews from Hostaway API...</p>
        </div>
      </div>
    )
  }

  // Show error state
  if (error) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-semibold">Review Manager Dashboard</h1>
          <p className="text-gray-500 mt-1">Error loading reviews</p>
        </div>
        <div className="card p-8 text-center">
          <div className="text-red-500 text-4xl mb-4">⚠️</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Failed to load reviews</h3>
          <p className="text-gray-600 mb-4">Error: {error.message}</p>
          <button
            onClick={() => mutate()}
            className="btn btn-primary"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Review Manager Dashboard</h1>
          <p className="text-gray-500 mt-1">Manage and approve guest reviews across all properties</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/properties" className="btn btn-ghost">
            View All Properties
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card p-5 flex items-center gap-4">
          <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-gray-100 text-gray-600 text-xl">★</div>
          <div><div className="text-sm text-gray-500">Average Rating</div><div className="text-2xl font-semibold">{averageRating}</div></div>
        </div>
        <div className="card p-5 flex items-center gap-4">
          <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-gray-100 text-gray-600 text-xl">💬</div>
          <div><div className="text-sm text-gray-500">Total Reviews</div><div className="text-2xl font-semibold">{reviews.length}</div></div>
        </div>
        <div className="card p-5 flex items-center gap-4">
          <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-green-100 text-green-600 text-xl">✓</div>
          <div><div className="text-sm text-gray-500">Approved</div><div className="text-2xl font-semibold">{approved}</div></div>
        </div>
        <div className="card p-5 flex items-center gap-4">
          <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-orange-100 text-orange-600 text-xl">⏳</div>
          <div><div className="text-sm text-gray-500">Pending</div><div className="text-2xl font-semibold">{pending}</div></div>
        </div>
      </div>
      
      <div className="card p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-600">Property</label>
            <select className="rounded-xl border border-gray-300 px-3 py-2" value={filters.propertyId} onChange={(e) => setFilters(f => ({ ...f, propertyId: e.target.value }))}>
              <option value="all">All Properties</option>
              {HOSTAWAY_PROPERTIES.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-600">Rating</label>
            <select className="rounded-xl border border-gray-300 px-3 py-2" value={filters.rating} onChange={(e) => setFilters(f => ({ ...f, rating: e.target.value }))}>
              <option value="all">All Ratings</option>
              <option value="4">4+</option>
              <option value="4.5">4.5+</option>
              <option value="5">5 only</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-600">Channel</label>
            <select className="rounded-xl border border-gray-300 px-3 py-2" value={filters.channel} onChange={(e) => setFilters(f => ({ ...f, channel: e.target.value }))}>
              <option value="all">All Channels</option>
              <option value="airbnb">Airbnb</option>
              <option value="booking">Booking.com</option>
              <option value="google">Google</option>
              <option value="direct">Direct</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-600">Time Period</label>
            <select className="rounded-xl border border-gray-300 px-3 py-2" value={filters.period} onChange={(e) => setFilters(f => ({ ...f, period: e.target.value }))}>
              <option value="7">Last 7 days</option>
              <option value="30">Last 30 days</option>
              <option value="90">Last 90 days</option>
              <option value="365">Last year</option>
            </select>
          </div>
        </div>

        <table className="mt-6 min-w-full text-sm">
          <thead className="bg-gray-50 text-left text-gray-500">
            <tr>
              <th className="px-6 py-3">Guest</th>
              <th className="px-6 py-3">Property</th>
              <th className="px-6 py-3">Rating</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {reviews.map(r => {
              const prop = HOSTAWAY_PROPERTIES.find(p => p.id === r.propertyId)
              const date = new Date(r.submittedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
              return (
                <tr key={r.id} className="border-t border-gray-200">
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">{r.guestName}</div>
                    <div className="text-gray-500 text-xs">{r.channel === 'booking' ? 'Booking.com' : r.channel === 'airbnb' ? 'Airbnb' : r.channel === 'google' ? 'Google' : 'Direct'}</div>
                  </td>
                  <td className="px-6 py-4">{prop?.name}</td>
                  <td className="px-6 py-4"><div className="flex items-center gap-2"><span>{r.rating.toFixed(1)}</span><Stars value={r.rating} /></div></td>
                  <td className="px-6 py-4 whitespace-nowrap">{date}</td>
                  <td className="px-6 py-4">
                    <span className={`badge ${r.status === 'approved' ? 'badge-green' : 'badge-gray'}`}>{r.status[0].toUpperCase() + r.status.slice(1)}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {r.status === 'pending' ? (
                        <button className="text-green-700 hover:underline text-sm" onClick={() => approveReview(r.id)}>Approve</button>
                      ) : (
                        <>
                          <div className="flex items-center gap-2">
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                checked={r.isSelected === true}
                                onChange={() => toggleReviewSelection(r.id, r.isSelected === true)}
                                className="sr-only peer"
                              />
                              <div className={`relative w-9 h-5 rounded-full peer transition-colors duration-200 ease-in-out ${
                                r.isSelected === true
                                  ? 'bg-blue-600 peer-focus:ring-2 peer-focus:ring-blue-300'
                                  : 'bg-gray-200 peer-focus:ring-2 peer-focus:ring-gray-300'
                              }`}>
                                <div className={`absolute top-[2px] left-[2px] bg-white border border-gray-300 rounded-full h-4 w-4 transition-transform duration-200 ease-in-out ${
                                  r.isSelected === true ? 'translate-x-4' : 'translate-x-0'
                                }`}></div>
                              </div>
                            </label>
                            <span className={`text-xs ${r.isSelected === true ? 'text-blue-600 font-medium' : 'text-gray-500'}`}>
                              {r.isSelected === true ? 'Public' : 'Private'}
                            </span>
                          </div>
                          <a href={`/property/${r.propertyId}`} className="text-blue-700 hover:underline text-sm">View</a>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              )
            })}
            {!reviews.length && (
              <tr><td colSpan={6} className="px-6 py-10 text-center">No reviews</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Bulk Actions for Review Selection */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Public Display Selection</h3>
          <div className="text-sm text-gray-500">
            Select which approved reviews to display on property pages
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            className="btn btn-primary"
            onClick={async () => {
              const approvedReviews = reviews.filter(r => r.status === 'approved')
              const updates = approvedReviews.map(r => ({ reviewId: r.id, isSelected: true }))

              try {
                const response = await fetch('/api/reviews/bulk-update', {
                  method: 'PATCH',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ updates })
                })

                if (response.ok) {
                  mutate() // Refresh data
                }
              } catch (error) {
                console.error('Error selecting all approved reviews:', error)
              }
            }}
          >
            Select All Approved
          </button>
          <button
            className="btn btn-ghost"
            onClick={async () => {
              const selectedReviews = reviews.filter(r => r.isSelected === true)
              const updates = selectedReviews.map(r => ({ reviewId: r.id, isSelected: false }))

              try {
                const response = await fetch('/api/reviews/bulk-update', {
                  method: 'PATCH',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ updates })
                })

                if (response.ok) {
                  mutate() // Refresh data
                }
              } catch (error) {
                console.error('Error deselecting all reviews:', error)
              }
            }}
          >
            Deselect All
          </button>
          <button
            className="btn btn-ghost"
            onClick={async () => {
              const highRatedReviews = reviews.filter(r => r.status === 'approved' && r.rating >= 4.5)
              const updates = highRatedReviews.map(r => ({ reviewId: r.id, isSelected: true }))

              try {
                const response = await fetch('/api/reviews/bulk-update', {
                  method: 'PATCH',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ updates })
                })

                if (response.ok) {
                  mutate() // Refresh data
                }
              } catch (error) {
                console.error('Error selecting high-rated reviews:', error)
              }
            }}
          >
            Select High Rated (4.5+)
          </button>
        </div>

        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
          <div className="text-sm text-blue-800">
            <strong>Tip:</strong> Only approved reviews can be selected for public display. Use the toggles in the table below to control individual review visibility on property pages.
          </div>
        </div>
      </div>

      <GoogleReviewsSync properties={HOSTAWAY_PROPERTIES} onSyncComplete={() => mutate()} />

    </div>
  )
}
