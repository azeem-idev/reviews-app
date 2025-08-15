import type { Property, Review } from './types'

export const PROPERTIES: Property[] = [
  { id: 'p1', name: 'Downtown Loft A', city: 'New York', address: '123 Main St', channelIds: ['airbnb', 'booking', 'google'], googlePlaceId: 'ChIJN1t_tDeuEmsRUsoyG83frY4' },
  { id: 'p2', name: 'Riverside Studio B', city: 'San Francisco', address: '42 River Rd', channelIds: ['booking', 'google'], googlePlaceId: 'ChIJIQBpAG2ahYAR_6128GcTUEo' },
  { id: 'p3', name: 'Old Town Suite C', city: 'Chicago', address: '77 Oak Ave', channelIds: ['airbnb', 'google'], googlePlaceId: 'ChIJ7cv00DwsDogRAMDACa2m4K8' },
  { id: 'p4', name: 'Beachfront Villa D', city: 'Miami', address: '88 Ocean Drive', channelIds: ['airbnb', 'booking', 'direct'], googlePlaceId: 'ChIJEcHIDqKw2YgRZU-t3XHylv8' },
  { id: 'p5', name: 'Mountain Cabin E', city: 'Denver', address: '456 Pine Trail', channelIds: ['airbnb', 'direct'], googlePlaceId: 'ChIJzxcfI6qAa4cR1jaKJ_j0jhE' },
  { id: 'p6', name: 'Urban Penthouse F', city: 'Los Angeles', address: '789 Sunset Blvd', channelIds: ['booking', 'google', 'direct'], googlePlaceId: 'ChIJE9on3F3HwoAR9AhGJW_fL-I' },
  { id: 'p7', name: 'Historic Brownstone G', city: 'Boston', address: '321 Beacon St', channelIds: ['airbnb', 'booking'], googlePlaceId: 'ChIJGzE-4iVw44kRoOhiASS_fHg' },
  { id: 'p8', name: 'Desert Retreat H', city: 'Phoenix', address: '654 Cactus Way', channelIds: ['direct', 'google'], googlePlaceId: 'ChIJa_8nMndKK4cRuQkVcL_0VLs' }
]

export const REVIEWS: Review[] = [
  // Recent Reviews (Last 7 days)
  {
    id: 'r1', guestName: 'Sarah Johnson', channel: 'airbnb', propertyId: 'p1', rating: 5,
    text: 'Amazing stay! The location was perfect and the host was super helpful. The loft exceeded all expectations with modern amenities and stunning city views.',
    submittedAt: '2025-08-14T22:45:14Z', status: 'pending', isPublic: false, isSelected: false,
    categories: [ { category: 'cleanliness', rating: 10 }, { category: 'communication', rating: 10 }, { category: 'location', rating: 9 } ]
  },
  {
    id: 'r2', guestName: 'Mike Chen', channel: 'booking', propertyId: 'p2', rating: 4.5,
    text: 'Great location with beautiful river view. Quiet and clean. Perfect for a weekend getaway.',
    submittedAt: '2025-08-13T14:00:00Z', status: 'approved', isPublic: true, isSelected: true,
    categories: [ { category: 'checkin', rating: 9 }, { category: 'accuracy', rating: 8 } ]
  },
  {
    id: 'r3', guestName: 'Emma Rodriguez', channel: 'booking', propertyId: 'p4', rating: 5,
    text: 'Absolutely stunning beachfront villa! Woke up to ocean views every morning. The property was immaculate and the host provided excellent recommendations.',
    submittedAt: '2025-08-12T16:30:00Z', status: 'approved', isPublic: true, isSelected: true,
    categories: [ { category: 'cleanliness', rating: 10 }, { category: 'location', rating: 10 }, { category: 'value', rating: 9 } ]
  },
  {
    id: 'r4', guestName: 'James Wilson', channel: 'airbnb', propertyId: 'p5', rating: 4.5,
    text: 'Perfect mountain retreat! The cabin was cozy and well-equipped. Great hiking trails nearby. Only minor issue was WiFi could be stronger.',
    submittedAt: '2025-08-11T11:15:00Z', status: 'approved', isPublic: false, isSelected: false,
    categories: [ { category: 'cleanliness', rating: 9 }, { category: 'location', rating: 10 }, { category: 'communication', rating: 8 } ]
  },
  {
    id: 'r5', guestName: 'Lisa Park', channel: 'direct', propertyId: 'p6', rating: 5,
    text: 'Luxury penthouse with incredible views of LA! Everything was perfect from check-in to check-out. Will definitely book again.',
    submittedAt: '2025-08-10T20:00:00Z', status: 'approved', isPublic: true, isSelected: true
  },

  // Last 30 days
  {
    id: 'r6', guestName: 'Anna Lee', channel: 'airbnb', propertyId: 'p3', rating: 4,
    text: 'Cozy place, walkable to everything. Would return! Great neighborhood with lots of restaurants and shops nearby.',
    submittedAt: '2025-08-09T11:00:00Z', status: 'approved', isPublic: true,
    categories: [ { category: 'location', rating: 9 }, { category: 'value', rating: 8 } ]
  },
  {
    id: 'r7', guestName: 'Tom Rivera', channel: 'direct', propertyId: 'p1', rating: 3.5,
    text: 'Nice stay overall, a bit noisy at night due to street traffic. The loft itself was clean and well-appointed.',
    submittedAt: '2025-08-08T09:30:00Z', status: 'pending', isPublic: false
  },
  {
    id: 'r8', guestName: 'Rachel Green', channel: 'booking', propertyId: 'p7', rating: 4.5,
    text: 'Beautiful historic brownstone in the heart of Boston! Walking distance to everything. Host was very responsive.',
    submittedAt: '2025-01-08T15:45:00Z', status: 'approved', isPublic: true,
    categories: [ { category: 'location', rating: 10 }, { category: 'communication', rating: 9 }, { category: 'accuracy', rating: 8 } ]
  },
  {
    id: 'r9', guestName: 'Carlos Mendez', channel: 'airbnb', propertyId: 'p4', rating: 5,
    text: 'Incredible beachfront experience! The villa was exactly as described. Private beach access was amazing. Highly recommend!',
    submittedAt: '2025-01-07T18:20:00Z', status: 'approved', isPublic: true,
    categories: [ { category: 'cleanliness', rating: 10 }, { category: 'location', rating: 10 }, { category: 'accuracy', rating: 10 } ]
  },
  {
    id: 'r10', guestName: 'Sophie Turner', channel: 'direct', propertyId: 'p8', rating: 4,
    text: 'Unique desert retreat with stunning sunset views. Very peaceful and relaxing. Perfect for disconnecting from city life.',
    submittedAt: '2025-01-06T12:30:00Z', status: 'approved', isPublic: false
  },
  {
    id: 'r11', guestName: 'Jennifer Martinez', channel: 'google', propertyId: 'p1', rating: 5,
    text: 'Exceptional location in the heart of downtown! The loft was spotless and the host was incredibly responsive. Perfect for business travelers.',
    submittedAt: '2025-01-05T16:20:00Z', status: 'approved',
    googleReviewId: 'ChZDSUhNMG9nS0VJQ0FnSUNBZ0lDQWdREAE',
    authorPhotoUrl: 'https://lh3.googleusercontent.com/a-/ALV-UjWxyz123',
    relativeTimeDescription: '10 days ago'
  },
  {
    id: 'r12', guestName: 'David Kim', channel: 'google', propertyId: 'p2', rating: 4.5,
    text: 'Beautiful river views and very peaceful. Great amenities and easy check-in process.',
    submittedAt: '2025-01-04T08:45:00Z', status: 'approved',
    googleReviewId: 'ChZDSUhNMG9nS0VJQ0FnSUNBZ0lDQWdREAE',
    authorPhotoUrl: 'https://lh3.googleusercontent.com/a-/ALV-UjXabc456',
    relativeTimeDescription: '11 days ago'
  },
  {
    id: 'r13', guestName: 'Marcus Johnson', channel: 'booking', propertyId: 'p6', rating: 4,
    text: 'Great penthouse with amazing city views. The rooftop terrace was a highlight. Minor issues with parking but overall excellent.',
    submittedAt: '2025-01-03T14:15:00Z', status: 'approved',
    categories: [ { category: 'location', rating: 9 }, { category: 'cleanliness', rating: 8 }, { category: 'value', rating: 7 } ]
  },
  {
    id: 'r14', guestName: 'Amanda Foster', channel: 'airbnb', propertyId: 'p5', rating: 5,
    text: 'Mountain cabin was absolutely perfect! Cozy fireplace, fully equipped kitchen, and incredible mountain views. Host thought of everything.',
    submittedAt: '2025-01-02T10:30:00Z', status: 'approved',
    categories: [ { category: 'cleanliness', rating: 10 }, { category: 'communication', rating: 10 }, { category: 'accuracy', rating: 10 } ]
  },
  {
    id: 'r15', guestName: 'Lisa Thompson', channel: 'google', propertyId: 'p3', rating: 4,
    text: 'Great location for exploring Chicago. The suite was comfortable and well-equipped. Easy access to public transportation.',
    submittedAt: '2025-01-01T19:30:00Z', status: 'approved',
    googleReviewId: 'ChZDSUhNMG9nS0VJQ0FnSUNBZ0lDQWdSEAE',
    authorPhotoUrl: 'https://lh3.googleusercontent.com/a-/ALV-UjYdef789',
    relativeTimeDescription: '2 weeks ago'
  },

  // December 2024 Reviews (30-60 days ago)
  {
    id: 'r16', guestName: 'Robert Chen', channel: 'booking', propertyId: 'p7', rating: 3.5,
    text: 'Historic charm but some maintenance issues. The location is unbeatable but the heating system needs attention.',
    submittedAt: '2024-12-28T16:45:00Z', status: 'pending'
  },
  {
    id: 'r17', guestName: 'Maria Santos', channel: 'direct', propertyId: 'p4', rating: 5,
    text: 'Dream vacation at the beachfront villa! Every detail was perfect. The private beach access made it extra special.',
    submittedAt: '2024-12-25T12:00:00Z', status: 'approved'
  },
  {
    id: 'r18', guestName: 'Kevin O\'Brien', channel: 'airbnb', propertyId: 'p1', rating: 4.5,
    text: 'Excellent downtown location with all amenities. Perfect for business travel. Would definitely stay again.',
    submittedAt: '2024-12-22T09:15:00Z', status: 'approved',
    categories: [ { category: 'location', rating: 10 }, { category: 'communication', rating: 9 } ]
  },
  {
    id: 'r19', guestName: 'Elena Petrov', channel: 'google', propertyId: 'p8', rating: 4.5,
    text: 'Unique desert experience with breathtaking sunsets. Very peaceful and well-maintained property.',
    submittedAt: '2024-12-20T17:30:00Z', status: 'approved',
    googleReviewId: 'ChZDSUhNMG9nS0VJQ0FnSUNBZ0lDQWdTEAE',
    authorPhotoUrl: 'https://lh3.googleusercontent.com/a-/ALV-UjZghi012',
    relativeTimeDescription: '4 weeks ago'
  },
  {
    id: 'r20', guestName: 'Daniel Wright', channel: 'booking', propertyId: 'p2', rating: 4,
    text: 'Nice riverside studio with good amenities. The view was lovely but the bed could be more comfortable.',
    submittedAt: '2024-12-18T11:20:00Z', status: 'approved',
    categories: [ { category: 'location', rating: 9 }, { category: 'cleanliness', rating: 8 }, { category: 'comfort', rating: 6 } ]
  },

  // November 2024 Reviews (60-90 days ago)
  {
    id: 'r21', guestName: 'Isabella Garcia', channel: 'airbnb', propertyId: 'p3', rating: 5,
    text: 'Perfect Chicago getaway! The Old Town location was ideal for exploring the city. Host was incredibly helpful with recommendations.',
    submittedAt: '2024-11-15T14:45:00Z', status: 'approved',
    categories: [ { category: 'location', rating: 10 }, { category: 'communication', rating: 10 }, { category: 'cleanliness', rating: 9 } ]
  },
  {
    id: 'r22', guestName: 'Michael Brown', channel: 'direct', propertyId: 'p6', rating: 3,
    text: 'Good location but had some issues with the air conditioning. The view from the penthouse was spectacular though.',
    submittedAt: '2024-11-10T16:00:00Z', status: 'pending'
  },
  {
    id: 'r23', guestName: 'Priya Patel', channel: 'booking', propertyId: 'p4', rating: 5,
    text: 'Absolutely magical beachfront stay! The villa exceeded all expectations. Perfect for a romantic getaway.',
    submittedAt: '2024-11-05T13:30:00Z', status: 'approved',
    categories: [ { category: 'location', rating: 10 }, { category: 'cleanliness', rating: 10 }, { category: 'value', rating: 9 } ]
  },
  {
    id: 'r24', guestName: 'Alex Thompson', channel: 'airbnb', propertyId: 'p5', rating: 4.5,
    text: 'Great mountain retreat for a weekend escape. The cabin was cozy and the hiking trails were amazing.',
    submittedAt: '2024-11-02T10:15:00Z', status: 'approved',
    categories: [ { category: 'location', rating: 10 }, { category: 'cleanliness', rating: 8 } ]
  },

  // October 2024 Reviews (90+ days ago)
  {
    id: 'r25', guestName: 'Natalie Kim', channel: 'google', propertyId: 'p7', rating: 4,
    text: 'Charming historic brownstone with character. Great location in Boston but some modern amenities could be updated.',
    submittedAt: '2024-10-28T15:20:00Z', status: 'approved',
    googleReviewId: 'ChZDSUhNMG9nS0VJQ0FnSUNBZ0lDQWdUEAE',
    authorPhotoUrl: 'https://lh3.googleusercontent.com/a-/ALV-UjAjkl345',
    relativeTimeDescription: '3 months ago'
  },
  {
    id: 'r26', guestName: 'Ryan Davis', channel: 'booking', propertyId: 'p1', rating: 4.5,
    text: 'Excellent downtown loft with modern amenities. Perfect for business travelers. Great restaurants nearby.',
    submittedAt: '2024-10-20T12:45:00Z', status: 'approved',
    categories: [ { category: 'location', rating: 9 }, { category: 'communication', rating: 9 }, { category: 'accuracy', rating: 8 } ]
  },
  {
    id: 'r27', guestName: 'Grace Liu', channel: 'direct', propertyId: 'p8', rating: 5,
    text: 'Incredible desert retreat! The stargazing opportunities were unmatched. Perfect for a digital detox.',
    submittedAt: '2024-10-15T19:00:00Z', status: 'approved'
  },
  {
    id: 'r28', guestName: 'Jordan Martinez', channel: 'airbnb', propertyId: 'p2', rating: 3.5,
    text: 'Nice location by the river but the studio felt a bit cramped for two people. Good for a short stay.',
    submittedAt: '2024-10-10T08:30:00Z', status: 'approved',
    categories: [ { category: 'location', rating: 8 }, { category: 'value', rating: 6 } ]
  },

  // September 2024 Reviews (4+ months ago)
  {
    id: 'r29', guestName: 'Hannah Wilson', channel: 'booking', propertyId: 'p5', rating: 5,
    text: 'Perfect mountain cabin for a fall getaway! The changing leaves were spectacular. Highly recommend for nature lovers.',
    submittedAt: '2024-09-25T16:30:00Z', status: 'approved',
    categories: [ { category: 'location', rating: 10 }, { category: 'cleanliness', rating: 10 }, { category: 'communication', rating: 9 } ]
  },
  {
    id: 'r30', guestName: 'Carlos Rodriguez', channel: 'google', propertyId: 'p6', rating: 4,
    text: 'Great penthouse with stunning city views. The rooftop access was a nice touch. Some minor maintenance needed.',
    submittedAt: '2024-09-18T14:15:00Z', status: 'approved',
    googleReviewId: 'ChZDSUhNMG9nS0VJQ0FnSUNBZ0lDQWdVEAE',
    authorPhotoUrl: 'https://lh3.googleusercontent.com/a-/ALV-UjBmno678',
    relativeTimeDescription: '4 months ago'
  }
]
