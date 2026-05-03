# Lunch Club PWA

A Progressive Web App for subscription-based lunch ordering at bakeries.

## Features

- Phone number authentication with OTP
- Credit-based meal purchasing (5 or 10 meal packs)
- Daily menu selection with pickup time slots
- VIP pickup system
- Admin panel for menu management and order viewing

## Tech Stack

- **Frontend**: Next.js 16, React 19, Tailwind CSS
- **Backend**: Firebase (Auth, Firestore), Supabase (Database)
- **Database**: PostgreSQL via Supabase
- **PWA**: next-pwa for service worker and manifest

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up Supabase:
   - Create a Supabase project at [supabase.com](https://supabase.com)
   - Go to Settings > API to get your project URL and anon key
   - Run the SQL script in `supabase-schema.sql` in your Supabase SQL Editor to create the database tables

4. Set up Firebase:
   - Create a Firebase project
   - Enable Authentication (Phone) and Firestore
   - Add your Firebase config to `.env`
5. Configure environment variables (see Environment Variables section)
6. Run the development server:
   ```bash
   npm run dev
   ```
7. Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

Create a `.env` file with:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Firebase
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Payment Providers
MERCADOPAGO_ACCESS_TOKEN=your_mercadopago_token
PAYPAL_CLIENT_ID=your_paypal_client_id
PAYPAL_CLIENT_SECRET=your_paypal_client_secret
```

## Database Schema

The application uses Supabase with PostgreSQL. The schema includes:

- **User**: Phone number, credits, orders
- **Order**: Meal selection, pickup time, user association
- **Transaction**: Payment records with provider integration

Tables are created directly in Supabase as shown in the setup instructions above.

## Pages

- `/` - Login
- `/menu` - Daily menu selection
- `/credits` - Buy meal credits
- `/admin` - Admin panel

## Deployment

Deploy to Vercel or any static hosting with Firebase functions if needed.

## License

MIT
