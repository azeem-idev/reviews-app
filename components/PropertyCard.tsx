'use client'
import Link from 'next/link'
import { REVIEWS } from '@/lib/data'
import type { HostawayProperty } from '@/lib/hostaway-mock-data'

// Property type icons with better styling
const PropertyTypeIcon = ({ type }: { type: string }) => {
  const iconConfig = {
    apartment: { icon: '🏢', bg: 'bg-blue-50', text: 'text-blue-600' },
    house: { icon: '🏠', bg: 'bg-green-50', text: 'text-green-600' },
    villa: { icon: '🏖️', bg: 'bg-cyan-50', text: 'text-cyan-600' },
    cabin: { icon: '🏔️', bg: 'bg-orange-50', text: 'text-orange-600' },
    studio: { icon: '🏙️', bg: 'bg-purple-50', text: 'text-purple-600' },
    penthouse: { icon: '🌆', bg: 'bg-indigo-50', text: 'text-indigo-600' }
  }
  
  const config = iconConfig[type as keyof typeof iconConfig] || iconConfig.house
  
  return (
    <div className={`w-12 h-12 rounded-xl ${config.bg} flex items-center justify-center text-xl`}>
      {config.icon}
    </div>
  )
}

// Channel badges with better styling
const ChannelBadges = ({ channelIds }: { channelIds: string[] }) => {
  const channelConfig = {
    airbnb: { name: 'Airbnb', color: 'bg-red-100 text-red-700 border-red-200' },
    booking: { name: 'Booking.com', color: 'bg-blue-100 text-blue-700 border-blue-200' },
    google: { name: 'Google', color: 'bg-green-100 text-green-700 border-green-200' },
    direct: { name: 'Direct', color: 'bg-gray-100 text-gray-700 border-gray-200' }
  }

  return (
    <div className="flex flex-wrap gap-1.5">
      {channelIds.map(channel => {
        const config = channelConfig[channel as keyof typeof channelConfig] || channelConfig.direct
        return (
          <span 
            key={channel}
            className={`px-2 py-1 rounded-md text-xs font-medium border ${config.color}`}
          >
            {config.name}
          </span>
        )
      })}
    </div>
  )
}

// Star rating component
const StarRating = ({ rating, reviewCount }: { rating: number; reviewCount: number }) => {
  const fullStars = Math.floor(rating)
  const hasHalfStar = rating % 1 >= 0.5
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0)

  return (
    <div className="flex items-center gap-1">
      <div className="flex">
        {[...Array(fullStars)].map((_, i) => (
          <span key={i} className="text-yellow-400">★</span>
        ))}
        {hasHalfStar && <span className="text-yellow-400">☆</span>}
        {[...Array(emptyStars)].map((_, i) => (
          <span key={i} className="text-gray-300">★</span>
        ))}
      </div>
      <span className="text-sm font-medium text-gray-900">{rating.toFixed(1)}</span>
      <span className="text-xs text-gray-500">({reviewCount})</span>
    </div>
  )
}

interface PropertyCardProps {
  property: HostawayProperty
  showFullDetails?: boolean
}

export function PropertyCard({ property, showFullDetails = true }: PropertyCardProps) {
  // Get reviews for this property
  const propertyReviews = REVIEWS.filter(r => r.propertyId === property.id && r.status === 'approved')
  const averageRating = propertyReviews.length > 0 
    ? propertyReviews.reduce((sum, r) => sum + r.rating, 0) / propertyReviews.length 
    : 0

  return (
    <Link href={`/property/${property.id}`} className="block group">
      <div className="card p-0 h-full hover:shadow-xl transition-all duration-300 group-hover:border-gray-300 group-hover:-translate-y-1 overflow-hidden">
        {/* Header with gradient background */}
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-6 border-b border-gray-100">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-4">
              <div>
                <h3 className="font-semibold text-xl text-gray-900 group-hover:text-blue-600 transition-colors">
                  {property.name}
                </h3>
              </div>
            </div>
            <div className={`px-3 py-1 rounded-full text-xs font-semibold ${property.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {property.isActive ? '✓ Active' : '⏸ Inactive'}
            </div>
          </div>

          {averageRating > 0 && (
            <StarRating rating={averageRating} reviewCount={propertyReviews.length} />
          )}
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {showFullDetails && (
            <>
              <div className="grid grid-cols-3 gap-3">
                <div className="text-center p-3 bg-gray-50 rounded-xl">
                  <div className="text-lg font-bold text-gray-900">{property.bedrooms}</div>
                  <div className="text-xs text-gray-600">Bedrooms</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-xl">
                  <div className="text-lg font-bold text-gray-900">{property.bathrooms}</div>
                  <div className="text-xs text-gray-600">Bathrooms</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-xl">
                  <div className="text-lg font-bold text-gray-900">{property.maxGuests}</div>
                  <div className="text-xs text-gray-600">Max Guests</div>
                </div>
              </div>
            </>
          )}

          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-gray-900">
                ${property.basePrice}
                <span className="text-base font-normal text-gray-600">/night</span>
              </div>
              <div className="text-xs text-gray-500 capitalize">
                {property.propertyType}
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-gray-500 mb-1">Available on:</div>
              <div className="text-sm font-medium text-gray-700">
                {property.channelIds.length} platform{property.channelIds.length !== 1 ? 's' : ''}
              </div>
            </div>
          </div>

          {showFullDetails && (
            <div className="pt-4 border-t border-gray-100">
              <ChannelBadges channelIds={property.channelIds} />
            </div>
          )}
        </div>

        {/* Footer with hover effect */}
        <div className="px-6 py-3 bg-gray-50 border-t border-gray-100 group-hover:bg-blue-50 transition-colors">
          <div className="flex items-center justify-between text-xs text-gray-600 group-hover:text-blue-600">
            <span>ID: {property.hostawayId}</span>
            <span className="flex items-center gap-1">
              View Details <span className="group-hover:translate-x-1 transition-transform">→</span>
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
