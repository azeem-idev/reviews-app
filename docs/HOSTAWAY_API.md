# Hostaway Mock API Documentation

This document describes the mock Hostaway API endpoints available in the FlexLiving Reviews application.

## Base URL
All API endpoints are prefixed with `/api/`

## Authentication
Currently, no authentication is required for mock endpoints. In a production environment, you would need to include Hostaway API credentials.

## Endpoints

### Reviews

#### GET /api/reviews/hostaway
Fetch reviews with filtering and statistics.

**Query Parameters:**
- `propertyId` (string): Filter by property ID ('all' for all properties)
- `channel` (string): Filter by channel ('all', 'airbnb', 'booking', 'google', 'direct')
- `rating` (string): Minimum rating filter ('all', '4', '4.5', '5')
- `periodDays` (number): Time period in days (7, 30, 90, 365)

**Response:**
```json
{
  "status": "success",
  "count": 15,
  "result": [
    {
      "id": "r1",
      "propertyId": "p1",
      "guestName": "Sarah Johnson",
      "channel": "airbnb",
      "rating": 5,
      "text": "Amazing stay!...",
      "submittedAt": "2025-01-15T22:45:14Z",
      "status": "pending",
      "categories": [
        { "category": "cleanliness", "rating": 10 }
      ],
      "googleReviewId": null,
      "authorPhotoUrl": null,
      "relativeTimeDescription": null
    }
  ],
  "stats": {
    "totalReviews": 15,
    "averageRating": 4.3,
    "ratingDistribution": { "5": 8, "4": 5, "3": 2, "2": 0, "1": 0 },
    "channelBreakdown": { "airbnb": 6, "booking": 5, "google": 3, "direct": 1 },
    "statusBreakdown": { "approved": 12, "pending": 3 },
    "recentActivity": { "last7Days": 5, "last30Days": 15 }
  },
  "filters": {
    "propertyId": "all",
    "channel": "all",
    "rating": "all",
    "periodDays": 30
  }
}
```

### Properties

#### GET /api/hostaway/properties
Fetch properties with filtering and pagination.

**Query Parameters:**
- `city` (string): Filter by city name
- `propertyType` (string): Filter by property type ('apartment', 'house', 'villa', 'cabin', 'studio', 'penthouse')
- `minPrice` (number): Minimum base price
- `maxPrice` (number): Maximum base price
- `isActive` (boolean): Filter by active status
- `limit` (number): Number of results per page (default: 50)
- `offset` (number): Pagination offset (default: 0)

**Response:**
```json
{
  "status": "success",
  "result": [
    {
      "id": "p1",
      "name": "Downtown Loft A",
      "city": "New York",
      "address": "123 Main St",
      "channelIds": ["airbnb", "booking", "google"],
      "googlePlaceId": "ChIJN1t_tDeuEmsRUsoyG83frY4",
      "hostawayId": 12345,
      "propertyType": "apartment",
      "bedrooms": 2,
      "bathrooms": 2,
      "maxGuests": 4,
      "basePrice": 250,
      "currency": "USD",
      "timezone": "America/New_York",
      "isActive": true,
      "createdAt": "2023-06-15T10:00:00Z",
      "updatedAt": "2025-01-10T14:30:00Z"
    }
  ],
  "count": 8,
  "total": 8,
  "limit": 50,
  "offset": 0,
  "hasMore": false
}
```

#### POST /api/hostaway/properties
Create a new property.

**Request Body:**
```json
{
  "name": "New Property",
  "city": "Miami",
  "address": "123 Beach Ave",
  "propertyType": "villa",
  "bedrooms": 3,
  "bathrooms": 2,
  "maxGuests": 6,
  "basePrice": 300,
  "channelIds": ["airbnb", "booking"],
  "currency": "USD",
  "timezone": "America/New_York"
}
```

### Reservations

#### GET /api/hostaway/reservations
Fetch reservations with filtering and pagination.

**Query Parameters:**
- `propertyId` (string): Filter by property ID
- `status` (string): Filter by status ('confirmed', 'cancelled', 'completed')
- `channel` (string): Filter by booking channel
- `startDate` (string): Filter by check-in date range start (YYYY-MM-DD)
- `endDate` (string): Filter by check-in date range end (YYYY-MM-DD)
- `guestEmail` (string): Filter by guest email
- `limit` (number): Number of results per page (default: 50)
- `offset` (number): Pagination offset (default: 0)

**Response:**
```json
{
  "status": "success",
  "result": [
    {
      "id": 789001,
      "propertyId": "p1",
      "guestName": "Sarah Johnson",
      "guestEmail": "sarah.j@email.com",
      "checkInDate": "2025-01-14",
      "checkOutDate": "2025-01-17",
      "totalPrice": 750,
      "currency": "USD",
      "status": "completed",
      "channel": "airbnb",
      "createdAt": "2025-01-10T09:00:00Z"
    }
  ],
  "count": 5,
  "total": 5,
  "summary": {
    "totalRevenue": 4440,
    "averageBookingValue": 888,
    "statusCounts": {
      "completed": 4,
      "confirmed": 1
    }
  }
}
```

#### POST /api/hostaway/reservations
Create a new reservation.

#### PATCH /api/hostaway/reservations
Update reservation status.

### Analytics

#### GET /api/hostaway/analytics
Fetch analytics data for properties.

**Query Parameters:**
- `propertyId` (string): Specific property ID or 'all'
- `period` (string): Time period (default: '2025-01')
- `metric` (string): Specific metric to return
- `compare` (boolean): Include comparison with previous period

**Response:**
```json
{
  "status": "success",
  "result": [
    {
      "propertyId": "p1",
      "period": "2025-01",
      "totalReservations": 8,
      "totalRevenue": 2100,
      "averageRating": 4.6,
      "occupancyRate": 0.85,
      "totalReviews": 6,
      "responseRate": 0.95,
      "averageDailyRate": 262
    }
  ],
  "summary": {
    "totalProperties": 8,
    "totalReservations": 42,
    "totalRevenue": 11250,
    "averageRating": 4.5,
    "averageOccupancyRate": 0.76,
    "totalReviews": 30,
    "averageResponseRate": 0.92,
    "averageDailyRate": 268
  }
}
```

#### POST /api/hostaway/analytics
Get revenue trends over time.

**Request Body:**
```json
{
  "propertyIds": ["p1", "p2"],
  "startDate": "2024-01-01",
  "endDate": "2025-01-31",
  "groupBy": "month"
}
```

## Google Reviews Integration

#### GET /api/reviews/google
Fetch Google reviews with optional refresh from Google Places API.

**Query Parameters:**
- `propertyId` (string): Property ID
- `refresh` (boolean): Fetch fresh data from Google Places API

#### POST /api/reviews/google
Sync reviews from Google Places API for a specific property.

**Request Body:**
```json
{
  "propertyId": "p1"
}
```

## Error Responses

All endpoints return errors in the following format:
```json
{
  "status": "error",
  "message": "Error description"
}
```

Common HTTP status codes:
- `400`: Bad Request (invalid parameters)
- `404`: Not Found (resource doesn't exist)
- `500`: Internal Server Error

## Mock Data

The application includes comprehensive mock data:
- **8 properties** across different cities and property types
- **30+ reviews** spanning different time periods and channels
- **5 reservations** with various statuses
- **Analytics data** with realistic metrics

All mock data is designed to demonstrate the full functionality of a property management system integrated with multiple booking channels and review platforms.
