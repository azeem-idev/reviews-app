# FlexLiving Reviews – Next.js 15 + TypeScript
Implements:
- Reviews Dashboard with filters, stats, and table
- Property Details page with a guest reviews section
- Mock Hostaway endpoint at `/api/reviews/hostaway`
- **Google Reviews Integration** with Google Places API
- Multi-channel review management (Airbnb, Booking.com, Google, Direct)

## Features

### Google Reviews Integration
- **Google Places API Integration**: Fetch real reviews from Google Places
- **Automatic Sync**: Sync reviews from Google Places for each property
- **Rich Review Data**: Includes author photos, relative timestamps, and Google-specific metadata
- **Fallback Support**: Uses mock data when API key is not configured

### Multi-Channel Support
- **Airbnb**: Traditional vacation rental reviews
- **Booking.com**: Hotel booking platform reviews
- **Google**: Google Places/Maps reviews
- **Direct**: Direct booking reviews

## Setup

### Local Development
```bash
npm i
cp .env.example .env
# Add your Google Places API key to .env.local
npm run dev
# http://localhost:3000/dashboard
```

### Google Places API Setup
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable the **Places API**
4. Create credentials (API Key)
5. Add the API key to your `.env.local` file:
   ```
   GOOGLE_PLACES_API_KEY=your_api_key_here
   ```

### Environment Variables
- `GOOGLE_PLACES_API_KEY`: Your Google Places API key
- `NODE_ENV`: Set to 'development' to use mock data instead of real API calls

## API Endpoints

### Reviews
- `GET /api/reviews/hostaway` - Get all reviews with filtering and comprehensive statistics
- `GET /api/reviews/google` - Get Google reviews with optional refresh
- `POST /api/reviews/google` - Sync reviews from Google Places API

### Hostaway Mock APIs
- `GET /api/hostaway/properties` - Get properties with filtering and pagination
- `POST /api/hostaway/properties` - Create new property
- `GET /api/hostaway/reservations` - Get reservations with filtering and summary stats
- `POST /api/hostaway/reservations` - Create new reservation
- `PATCH /api/hostaway/reservations` - Update reservation status
- `GET /api/hostaway/analytics` - Get analytics data with portfolio summary
- `POST /api/hostaway/analytics` - Get revenue trends over time

### Query Parameters
- `propertyId`: Filter by property ID ('all' for all properties)
- `channel`: Filter by channel ('all', 'airbnb', 'booking', 'google', 'direct')
- `rating`: Minimum rating filter ('all', '4', '4.5', '5')
- `periodDays`: Time period in days (7, 30, 90, 365)
- `refresh`: Set to 'true' to fetch fresh data from Google API
