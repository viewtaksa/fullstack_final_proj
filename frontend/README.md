# SimpleTarot Frontend

## Stack
- Next.js 14 (App Router)
- React 18
- TailwindCSS 3
- Zustand (State Management)
- React Hook Form
- Zod (Validation)
- Axios (HTTP Client)

## Project Structure

```
app/                 - Next.js App Router pages
├── (auth)/         - Authentication routes (login, register)
├── (protected)/    - Protected routes requiring auth
│   ├── dashboard   - User dashboard
│   ├── draw        - Draw tarot card
│   ├── history     - Reading history
│   └── admin       - Admin panel
components/         - Reusable React components
├── auth/          - Auth-related components
├── cards/         - Card display components
├── common/        - Common UI components
└── comments/      - Comment components
services/          - Axios API instances
store/             - Zustand stores
lib/               - Utility functions
hooks/             - Custom React hooks
styles/            - Global CSS
```

## Getting Started

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start dev server
npm run dev
```

## Features

✅ JWT Authentication with HTTP-only cookies
✅ Zustand global state management
✅ Protected routes
✅ Tarot card drawing
✅ Reading history with pagination
✅ Nested comments
✅ User statistics dashboard
✅ Admin card management
✅ Offline queue system
✅ Skeleton loading
✅ Responsive design (dark theme)

## API Integration

All API calls go through the Axios instance in `services/api.js` with:
- Automatic token handling
- Request/response interceptors
- Retry logic on failures
- Offline support

## Production Ready

This frontend includes:
- Error boundary handling
- Loading states
- Input validation
- Responsive layouts
- Accessibility features
- Performance optimization
