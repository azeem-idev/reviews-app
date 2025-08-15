import { REVIEWS } from '@/lib/data'
import { HOSTAWAY_PROPERTIES } from '@/lib/hostaway-mock-data'
import { applyStoredSelections } from '@/lib/storage'
import { notFound } from 'next/navigation'
import { Stars } from '@/components/Stars'

export default async function PropertyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const prop = HOSTAWAY_PROPERTIES.find(p => p.id === id)
  if (!prop) return notFound()

  const reviewsWithSelections = applyStoredSelections(REVIEWS)
  const approved = reviewsWithSelections.filter(r => r.propertyId === id && r.status === 'approved' && r.isSelected === true)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-12 space-y-6">
        <h1 className="text-3xl font-semibold">{prop.name}</h1>
        <section className="card p-6">
          <h2 className="text-xl font-semibold mb-2">About this property</h2>
          <p className="text-gray-600">A lovely stay in {prop.city}. Spacious and well located with modern amenities to make your stay enjoyable.</p>
        </section>

        <section className="card p-6">
          <h2 className="text-xl font-semibold mb-2">Amenities</h2>
          <ul className="grid grid-cols-2 md:grid-cols-3 gap-y-2 text-gray-700 text-sm">
            <li>Internet</li><li>Wireless</li><li>Kitchen</li><li>Washing Machine</li><li>Heating</li><li>Smoke Detector</li>
          </ul>
        </section>

        <section className="card p-6">
          <h2 className="text-xl font-semibold mb-4">Guest Reviews</h2>
          {!approved.length && <p className="text-gray-500">No approved reviews yet.</p>}
          <div className="space-y-4">
            {approved.map(r => (
              <div key={r.id} className="border-b last:border-none pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    {r.authorPhotoUrl && (
                      <img
                        src={r.authorPhotoUrl}
                        alt={r.guestName}
                        className="w-8 h-8 rounded-full"
                      />
                    )}
                    <div className="font-medium">{r.guestName}</div>
                  </div>
                  <div className="text-xs text-gray-500">
                    {r.relativeTimeDescription || new Date(r.submittedAt).toLocaleDateString()}
                  </div>
                  <div className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600">
                    {r.channel === 'booking' ? 'Booking.com' : r.channel === 'airbnb' ? 'Airbnb' : r.channel === 'google' ? 'Google' : 'Direct'}
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-sm font-semibold">{r.rating.toFixed(1)}</span>
                  <Stars value={r.rating} />
                </div>
                <p className="mt-2 text-gray-700">{r.text}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
