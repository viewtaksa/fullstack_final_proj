# SimpleTarot Frontend - Architecture & Implementation

## 🏗️ Project Structure

```
frontend/
├── app/                          # Next.js App Router
│   ├── (auth)/                  # Authentication routes (public)
│   │   ├── login/page.js        # Login page
│   │   ├── register/page.js     # Registration page
│   │   └── layout.js
│   ├── (protected)/             # Protected routes (auth required)
│   │   ├── dashboard/page.js    # Dashboard with statistics
│   │   ├── draw/page.js         # Draw card page
│   │   ├── history/page.js      # Reading history with pagination
│   │   ├── admin/page.js        # Admin card management
│   │   └── layout.js            # Protected routes wrapper
│   ├── layout.js                # Root layout with providers
│   └── page.js                  # Home page (redirects)
│
├── components/                   # Reusable React components
│   ├── auth/                    # Auth components
│   ├── cards/                   # Card display components
│   ├── comments/                # Comment components
│   │   └── CommentsSection.js  # 2-level nested comments
│   ├── common/                  # Shared UI components
│   │   ├── ProtectedRoute.js   # Route protection wrapper
│   │   ├── Header.js            # Navigation header
│   │   ├── Skeleton.js          # Loading skeletons
│   │   ├── index.js             # Button, Card, Input, Badge
│   │   └── OfflineIndicator.js # Offline status display
│   └── providers/               # Context/providers
│       └── AppProvider.js       # App initialization
│
├── services/                    # API services
│   ├── api.js                   # Axios instance with interceptors
│   └── index.js                 # API endpoint functions
│
├── store/                       # Zustand stores
│   ├── authStore.js             # Auth state management
│   └── offlineStore.js          # Offline queue management
│
├── lib/                         # Utility functions
│   ├── validation.js            # Zod schemas
│   ├── utils.js                 # Helper functions
│   └── debounce.js              # Debounce hook
│
├── hooks/                       # Custom React hooks
│   └── useInitializeAuth.js    # Auth initialization hook
│
├── styles/                      # Global styles
│   └── globals.css              # Dark theme + glassmorphism
│
├── public/                      # Static assets
│
├── .env.local                   # Environment variables
├── .eslintrc.json              # ESLint config
├── next.config.js              # Next.js config
├── tailwind.config.js          # Tailwind CSS config
├── postcss.config.js           # PostCSS config
└── package.json
```

## 🔐 Architecture Details

### 1. **Authentication Flow**
- Uses Zustand for global auth state (`authStore.js`)
- JWT stored in HTTP-only cookies (automatically sent)
- Token also kept in localStorage for quick access
- Protected routes check authentication before rendering
- Automatic logout on 401 with redirect to login

### 2. **API Layer**
- Centralized Axios instance (`services/api.js`)
- Request interceptors add JWT token
- Response interceptors handle errors & token expiry
- All endpoints wrapped in service functions (`services/index.js`)
- Supports offline queue for connectivity issues

### 3. **State Management**
- **authStore**: User info, login/register/logout, loading states
- **offlineStore**: Queue for offline actions, online/offline detection
- Hydration-safe (checks for `typeof window`)

### 4. **Form Validation**
- Zod schemas for all forms (`lib/validation.js`)
- React Hook Form for form management
- Validation rules: email format, password match, length constraints
- Real-time error display

### 5. **UI Components**
- Dark theme with glassmorphism effect
- Reusable components: Button, Card, Input, Badge, Skeleton
- Smooth transitions and hover effects
- Responsive design (mobile-first)
- Loading states with skeleton screens

### 6. **Offline Support**
- Detects online/offline events
- Queues actions when offline
- Automatically syncs when connection returns
- LocalStorage persistence
- Visual indicator of offline status

### 7. **Protected Routes**
- Route grouping with `(protected)` folder
- ProtectedRoute component guards access
- Redirects unauthenticated users to login
- Admin routes check user role

## 🔄 Data Flow Examples

### Login Flow
```
User Input → Form Validation → API Call → Token Storage → 
Auth Store Update → Redirect to Dashboard → Protected Route Access
```

### Draw Card Flow
```
User Clicks Draw → API Call → Response with Card Data → 
Display Card → Auto-sync if Offline → Add to History
```

### Comment Flow
```
User Submits Comment → API Call → Load All Comments → 
Display with Nesting (Parent + Replies) → Delete Option with Own Comments
```

### Offline Sync Flow
```
Network Down → Queue Action in localStorage → Network Up → 
Detect Online Event → Process Queue → Remove from Queue on Success
```

## 🎨 Design System

### Colors
- **Primary**: Purple (#a855f7)
- **Background**: Dark gradient (900-800)
- **Glass**: 5-10% white with blur effect
- **Text**: Light gray (#f3f4f6)
- **Error**: Red (#dc2626)

### Components
- **Button**: Multiple variants (primary, secondary, ghost, danger)
- **Card**: Glassmorphism container with padding
- **Input**: Dark background with focus states
- **Badge**: Colored pills for status indication
- **Skeleton**: Pulse animation for loading

### Effects
- Smooth transitions (0.3s ease-in-out)
- Glassmorphism (blur + opacity)
- Hover elevation (scale/shadow)
- Animations: spin, pulse, fade

## 🔧 Key Features

✅ **Authentication**
- Multi-step registration form
- Login with email/password
- Session persistence
- Auto-logout on token expiry

✅ **Readings**
- Draw random tarot card
- Card displays with meanings
- Reading history with pagination
- Statistics dashboard

✅ **Comments**
- Top-level comments on readings
- 2-level nested replies
- Own comment deletion
- Real-time loading

✅ **Admin**
- Create tarot cards
- Edit existing cards
- Delete cards (soft delete)
- Bulk card display

✅ **Offline**
- Detect network changes
- Queue actions while offline
- Automatic sync when online
- Visual offline indicator

✅ **UX**
- Skeleton loading screens
- Error boundaries
- Loading states
- Responsive design
- Dark theme

## 🚀 Performance Optimizations

1. **Code Splitting**: Next.js automatic route splitting
2. **Image Optimization**: Image components (configured)
3. **CSS**: Tailwind CSS with purging
4. **Debouncing**: Built-in for search operations
5. **Lazy Loading**: Components loaded on demand
6. **Cache**: Axios with timeout
7. **Retry Logic**: Built-in utility for failed requests

## 📦 Dependencies

```json
{
  "react": "^18.2.0",              // UI library
  "next": "^14.0.0",               // Framework
  "axios": "^1.6.0",               // HTTP client
  "zustand": "^4.4.0",             // State management
  "react-hook-form": "^7.47.0",    // Form handling
  "zod": "^3.22.0",                // Validation
  "tailwindcss": "^3.3.0",         // Styling
  "@hookform/resolvers": "^3.3.0", // Form validation
  "date-fns": "^2.30.0"            // Date formatting
}
```

## 🔒 Security Features

1. **HTTP-only Cookies**: Prevents XSS attacks
2. **CORS**: Restricted to backend domain
3. **Token Validation**: JWT verification on every request
4. **Input Validation**: Zod schemas enforce type safety
5. **XSS Protection**: React auto-escaping
6. **CSRF Prevention**: Cookies + SameSite

## 🎯 Development Workflow

### Setup
```bash
npm install          # Install dependencies
cp .env.example .env.local  # Setup environment
npm run dev         # Start dev server (localhost:3000)
```

### Testing the Flow
1. Register new account
2. Login with credentials
3. Draw a tarot card
4. View history with pagination
5. Add comments to readings
6. Test offline by disconnecting network

### Building for Production
```bash
npm run build       # Build for production
npm start          # Start production server
```

## 📋 Implementation Notes

### Route Protection
- `(protected)` group automatically protects all child routes
- ProtectedRoute component adds extra client-side safety
- Redirects to login if not authenticated

### Form Validation
- Zod schemas define all form constraints
- React Hook Form manages form state
- Errors display inline below inputs

### API Integration
- All API calls use service functions
- Centralized error handling
- Retry logic for failed requests
- Offline queue for connectivity issues

### State Persistence
- Auth state: localStorage + Zustand
- Offline queue: localStorage
- No SSR issues due to `typeof window` checks

### Styling
- Tailwind utility classes
- Global CSS for animations
- Dark mode forced with `dark` class
- Glassmorphism effect via backd rop-filter

## 🐛 Error Handling

- Try-catch blocks in all async functions
- User-friendly error messages
- Console logging for debugging (dev only)
- Graceful fallbacks for failed requests
- Automatic logout on 401 unauthorized

## 🧪 Testing Checklist

- [ ] Register and login flow
- [ ] Draw card and view result
- [ ] Paginate through history
- [ ] Add comment and reply
- [ ] Delete comment
- [ ] Admin: Create/Edit/Delete cards
- [ ] Offline: Draw while offline, sync when online
- [ ] Mobile responsiveness
- [ ] Error handling (bad credentials, etc.)
- [ ] Logout flow

---

**Built with Next.js 14, React 18, Tailwind CSS, and Zustand**
