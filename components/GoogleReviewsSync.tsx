'use client'
import { useState } from 'react'
import type { Property } from '@/lib/types'

interface GoogleReviewsSyncProps {
  properties: Property[]
  onSyncComplete?: () => void
}

export function GoogleReviewsSync({ properties, onSyncComplete }: GoogleReviewsSyncProps) {
  const [syncing, setSyncing] = useState<string | null>(null)
  const [lastSync, setLastSync] = useState<Record<string, Date>>({})

  const syncGoogleReviews = async (propertyId: string) => {
    setSyncing(propertyId)
    
    try {
      const response = await fetch('/api/reviews/google', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ propertyId }),
      })

      const result = await response.json()
      
      if (result.status === 'success') {
        setLastSync(prev => ({ ...prev, [propertyId]: new Date() }))
        onSyncComplete?.()
        alert(`Sync completed! ${result.synced} reviews processed (${result.new} new, ${result.updated} updated)`)
      } else {
        alert(`Sync failed: ${result.message}`)
      }
    } catch (error) {
      console.error('Sync error:', error)
      alert('Sync failed: Network error')
    } finally {
      setSyncing(null)
    }
  }

  const googleProperties = properties.filter(p => p.googlePlaceId && p.channelIds.includes('google'))

  if (googleProperties.length === 0) {
    return (
      <div className="card p-6">
        <h3 className="text-lg font-semibold mb-2">Google Reviews Sync</h3>
        <p className="text-gray-500">No properties configured with Google Places IDs.</p>
      </div>
    )
  }

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Google Reviews Sync</h3>
        <div className="text-sm text-gray-500">
          Sync latest reviews from Google Places
        </div>
      </div>
      
      <div className="space-y-3">
        {googleProperties.map(property => {
          const isSyncing = syncing === property.id
          const lastSyncTime = lastSync[property.id]
          
          return (
            <div key={property.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
              <div>
                <div className="font-medium">{property.name}</div>
                <div className="text-sm text-gray-500">
                  {property.city} • Place ID: {property.googlePlaceId?.slice(0, 20)}...
                </div>
                {lastSyncTime && (
                  <div className="text-xs text-green-600 mt-1">
                    Last synced: {lastSyncTime.toLocaleString()}
                  </div>
                )}
              </div>
              
              <button
                onClick={() => syncGoogleReviews(property.id)}
                disabled={isSyncing}
                className={`btn ${isSyncing ? 'btn-ghost' : 'btn-primary'} text-sm`}
              >
                {isSyncing ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin"></div>
                    Syncing...
                  </div>
                ) : (
                  'Sync Reviews'
                )}
              </button>
            </div>
          )
        })}
      </div>
      
      <div className="mt-4 p-3 bg-blue-50 rounded-lg">
        <div className="text-sm text-blue-800">
          <strong>Note:</strong> Google Places API has usage limits. Reviews are typically updated every few hours.
          This sync will fetch the latest available reviews for each property.
        </div>
      </div>
    </div>
  )
}
