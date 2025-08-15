'use client'
import { useState, useMemo } from 'react'
import { HOSTAWAY_PROPERTIES } from '@/lib/hostaway-mock-data'
import { PropertyCard } from '@/components/PropertyCard'



export default function PropertiesPage() {
  const [filters, setFilters] = useState({
    city: 'all',
    propertyType: 'all',
    minPrice: '',
    maxPrice: '',
    isActive: 'all'
  })

  const filteredProperties = useMemo(() => {
    return HOSTAWAY_PROPERTIES.filter(property => {
      if (filters.city !== 'all' && property.city !== filters.city) return false
      if (filters.propertyType !== 'all' && property.propertyType !== filters.propertyType) return false
      if (filters.minPrice && property.basePrice < Number(filters.minPrice)) return false
      if (filters.maxPrice && property.basePrice > Number(filters.maxPrice)) return false
      if (filters.isActive !== 'all' && property.isActive !== (filters.isActive === 'true')) return false
      return true
    })
  }, [filters])

  const cities = [...new Set(HOSTAWAY_PROPERTIES.map(p => p.city))].sort()
  const propertyTypes = [...new Set(HOSTAWAY_PROPERTIES.map(p => p.propertyType))].sort()

  // Calculate portfolio statistics
  const portfolioStats = useMemo(() => {
    const totalProperties = HOSTAWAY_PROPERTIES.length
    const activeProperties = HOSTAWAY_PROPERTIES.filter(p => p.isActive).length
    const totalValue = HOSTAWAY_PROPERTIES.reduce((sum, p) => sum + p.basePrice, 0)
    const averagePrice = totalValue / totalProperties
    const propertyTypeCount = HOSTAWAY_PROPERTIES.reduce((acc, p) => {
      acc[p.propertyType] = (acc[p.propertyType] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    return {
      totalProperties,
      activeProperties,
      totalValue,
      averagePrice,
      propertyTypeCount
    }
  }, [])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">Properties</h1>
        <p className="text-gray-500 mt-1">Manage your property portfolio across all channels</p>
      </div>

      {/* Portfolio Statistics */}
      <div className="card grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 flex items-center gap-4">
          <div className="h-12 w-12 flex items-center justify-center rounded-xl bg-blue-100 text-blue-600 text-2xl">🏠</div>
          <div>
            <div className="text-sm text-gray-500">Total Properties</div>
            <div className="text-2xl font-semibold">{portfolioStats.totalProperties}</div>
          </div>
        </div>
        <div className="p-5 flex items-center gap-4">
          <div className="h-12 w-12 flex items-center justify-center rounded-xl bg-purple-100 text-purple-600 text-2xl">💰</div>
          <div>
            <div className="text-sm text-gray-500">Avg. Price/Night</div>
            <div className="text-2xl font-semibold">${Math.round(portfolioStats.averagePrice)}</div>
          </div>
        </div>
        <div className="p-5 flex items-center gap-4">
          <div className="h-12 w-12 flex items-center justify-center rounded-xl bg-orange-100 text-orange-600 text-2xl">📊</div>
          <div>
            <div className="text-sm text-gray-500">Portfolio Value</div>
            <div className="text-2xl font-semibold">${portfolioStats.totalValue.toLocaleString()}/night</div>
          </div>
        </div>
      </div>

      {/* Properties Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProperties.map(property => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>

      {filteredProperties.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">🏠</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No properties found</h3>
          <p className="text-gray-500">Try adjusting your filters to see more results.</p>
        </div>
      )}
    </div>
  )
}
