# SimpleTarot - Full Stack Integration Guide

## 🎯 Project Overview

**SimpleTarot** is a complete MERN stack application for tarot card readings with user authentication, card management, reading history, nested comments, and offline support.

### Technology Stack

**Backend**
- Node.js + Express.js
- MongoDB + Mongoose ODM
- JWT Authentication (HTTP-only cookies)
- bcryptjs password hashing
- MongoDB transactions for atomic operations

**Frontend**
- Next.js 14 (App Router)
- React 18 (functional components)
- Zustand (state management)
- React Hook Form + Zod (forms & validation)
- TailwindCSS (styling)
- Axios (HTTP client)

---

## 📁 Project Structure

```
final-project/
├── backend/
│   ├── src/
│   │   ├── models/      (User, TarotCard, Reading, Comment)
│   │   ├── controllers/ (Auth, Card, Reading, Comment, System)
│   │   ├── services/    (Business logic)
│   │   ├── routes/      (API endpoints)
│   │   ├── middleware/  (Auth, validation, error handling)
│   │   ├── config/      (Database, JWT)
│   │   ├── utils/       (Error classes, utilities)
│   │   ├── app.js       (Express setup)
│   │   └── server.js    (Entry point)
│   ├── package.json
│   ├── .env
│   └── README.md
│
└── frontend/
    ├── app/
    │   ├── (auth)/      (Login, Register)
    │   ├── (protected)/ (Dashboard, Draw, History, Admin)
    │   └── page.js
    ├── components/      (Reusable UI components)
    ├── services/        (API client)
    ├── store/          (Zustand stores)
    ├── lib/            (Utilities, validation)
    ├── hooks/          (Custom hooks)
    ├── styles/         (Global CSS)
    ├── package.json
    ├── .env.local
    └── README.md
```

---

## 🚀 Installation & Setup

### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Configure environment
cp .env.example .env

# Edit .env with your settings:
# - NODE_ENV=development
# - PORT=5000
# - MONGODB_URI=mongodb://localhost:27017/simple-tarot
# - JWT_SECRET=your_secret_key

# Start MongoDB (if local)
mongod

# Run server
npm run dev  # Development with hot reload
npm start    # Production
```

**Backend runs on**: `http://localhost:5000`

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Configure environment
cp .env.example .env.local

# Edit .env.local:
# NEXT_PUBLIC_API_URL=http://localhost:5000/api

# Start dev server
npm run dev  # Development

# Build for production
npm run build
npm start    # Production
```

**Frontend runs on**: `http://localhost:3000`

---

## 🔑 Key Features & Workflows

### 1. **Authentication**

**Register Flow**
```
Frontend: /register
  ↓
Form submission with Zod validation
  ↓
POST /api/auth/register (username, email, password)
  ↓
Backend: Hash password, create user, generate JWT
  ↓
JWT in HTTP-only cookie + localStorage
  ↓
Redirect to /dashboard
```

**Login Flow**
```
POST /api/auth/login (email, password)
  ↓
Backend: Verify password, generate JWT
  ↓
Check login attempts (brute force protection)
  ↓
Return JWT in cookie
  ↓
Zustand auth store updates
  ↓
Protected routes now accessible
```

### 2. **Drawing Cards**

```
User clicks "Draw Card" → /draw page
  ↓
POST /api/readings/draw
  ↓
Backend: Use MongoDB aggregation to select random card
  ↓
Determine if reversed (50% chance)
  ↓
Create Reading record in transaction
  ↓
Return card details + meanings
  ↓
Frontend: Display card with animation
  ↓
Option to comment or draw again
```

### 3. **Reading History with Pagination**

```
GET /api/readings?page=1&limit=10
  ↓
Backend: MongoDB query with skip/limit
  ↓
Populate card and user details
  ↓
Return paginated results
  ↓
Frontend: Display with pagination controls
  ↓
Click reading to expand comments
```

### 4. **2-Level Nested Comments**

```
POST /api/comments/:readingId
  {
    content: "Great reading!",
    parentCommentId: null  // null = top-level
  }
  ↓
Backend: Create comment, add to reading's comment array
  ↓
GET /api/comments/:readingId
  ↓
Returns comments with populated replies
  ↓
Frontend: Display hierarchical structure
  ↓
Users can reply to comments (parentCommentId = parent's ID)
  ↓
Max 2 levels (no reply to reply)
```

### 5. **Offline Sync**

```
Network goes offline
  ↓
Browser detects offline event
  ↓
User draws card or comments
  ↓
Action queued in localStorage (offlineStore)
  ↓
UI shows "offline" indicator
  ↓
Network comes back online
  ↓
Detect online event
  ↓
Process queue: Send each queued action
  ↓
Remove from queue on success
  ↓
Sync complete, indicator disappears
```

### 6. **Admin Card Management**

```
/admin (admin-only page)
  ↓
Display all cards in grid
  ↓
Form to create new card:
  - Name, Arcana (Major/Minor), Suit, Number
  - Upright & Reversed meanings
  - Description
  ↓
Edit existing cards
  ↓
Delete cards (soft delete by default)
  ↓
All changes reflected immediately
```

---

## 🔒 Security Features Implemented

### Backend Security

✅ **Password Hashing**
- bcryptjs with 10 salt rounds
- Never stored in plain text

✅ **JWT Authentication**
- Issued on successful login/register
- Stored in HTTP-only cookies (XSS protection)
- 7-day expiration
- Verified on every protected request

✅ **Brute Force Protection**
- Max 5 login attempts per IP
- 15-minute account lock after max attempts
- Tracked via loginAttempts field in User model

✅ **IP-Based Circuit Breaker**
- Blocks IPs with excessive requests
- Configurable threshold (default: 5)
- Timeout before reset (default: 60 seconds)

✅ **Rate Limiting**
- 100 requests per IP per 15 minutes (general)
- 5 attempts per IP per 15 minutes (login)
- Uses express-rate-limit

✅ **Input Validation**
- Mongoose schema validation
- Email format checking
- Min/max length constraints
- Enum validation for categories

✅ **Soft Delete**
- Data preserved with `isDeleted` flag
- Queries automatically exclude soft-deleted records
- Optional hard delete for permanent removal

### Frontend Security

✅ **Protected Routes**
- Route groups with authenticated requirement
- Client-side route guards
- Auto-redirect to login if unauthorized

✅ **Token Management**
- Automatic token refresh on 401
- Token cleared on logout
- Saved in HTTP-only cookie + localStorage

✅ **Form Validation**
- Zod schemas enforce type safety
- Client-side validation before submission
- Server-side validation enforced

✅ **XSS Prevention**
- React auto-escapes content
- No dangerouslySetInnerHTML usage
- Input sanitization via React

---

## 📊 API Endpoints Reference

### Authentication (5 endpoints)
```
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/logout
GET    /api/auth/me
GET    /api/auth/users (admin)
```

### Tarot Cards (5 endpoints)
```
GET    /api/cards
GET    /api/cards/:id
POST   /api/cards (admin)
PATCH  /api/cards/:id (admin)
DELETE /api/cards/:id (admin)
```

### Readings (6 endpoints)
```
POST   /api/readings/draw
GET    /api/readings
GET    /api/readings/:id
DELETE /api/readings/:id
GET    /api/readings/stats/me
GET    /api/readings/stats/global
```

### Comments (3 endpoints)
```
POST   /api/comments/:readingId
GET    /api/comments/:readingId
DELETE /api/comments/:commentId
```

### System (1 endpoint)
```
GET    /api/system/info
```

**Total: 20+ endpoints**

---

## 🧪 Testing the Application

### 1. **User Registration & Login**
```bash
# 1. Go to http://localhost:3000/register
# 2. Fill form with:
#    Username: testuser
#    Email: test@example.com
#    Password: password123
# 3. Click "Create Account"
# 4. Should redirect to dashboard
# 5. Verify token in Application > Cookies > jwt
```

### 2. **Draw Card**
```bash
# 1. Navigate to http://localhost:3000/draw
# 2. Click "Draw My Card"
# 3. See random card with meaning
# 4. Click "Draw Again" or "View & Comment"
# 5. In DevTools: POST /api/readings/draw succeeds
```

### 3. **View History & Pagination**
```bash
# 1. Navigate to http://localhost:3000/history
# 2. See all your readings (first 10)
# 3. Test pagination buttons
# 4. Click "Comments" on any reading
# 5. Verify API: GET /api/readings?page=1&limit=10
```

### 4. **Comment System**
```bash
# 1. On any reading, click "Comments"
# 2. Add a comment (top-level)
# 3. Click "Reply" on the comment
# 4. Add a reply
# 5. Verify hierarchical display
# 6. Delete your own comment
# 7. API: POST /api/comments/{readingId}
```

### 5. **Admin Panel (if admin)**
```bash
# 1. Navigate to http://localhost:3000/admin
# 2. Click "+ Add Card"
# 3. Fill form with card details
# 4. Click "Create Card"
# 5. See in grid below
# 6. Click "Edit" to update
# 7. Click "Delete" to remove
```

### 6. **Offline Mode**
```bash
# 1. Open DevTools > Network > Offline
# 2. Try to draw a card
# 3. Should show "You are offline" message
# 4. Action gets queued
# 5. Go back online
# 6. DevTools > Online
# 7. Should sync automatically
# 8. Verify: GET /api/readings/draw succeeded
```

### 7. **Brute Force Protection**
```bash
# 1. Try logging in with wrong password 5 times
# 2. On 5th attempt, get "Account is locked" message
# 3. Wait 15 minutes or clear loginAttempts in DB
# 4. Try again - should work
```

---

## 🌍 Environment Variables

### Backend (.env)
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/simple-tarot
JWT_SECRET=your_super_secret_key
JWT_EXPIRE=7d
BCRYPT_ROUNDS=10
MAX_LOGIN_ATTEMPTS=5
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5000
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_AUTH_TOKEN_KEY=jwt
NEXT_PUBLIC_ENABLE_OFFLINE_SYNC=true
NEXT_PUBLIC_OFFLINE_QUEUE_KEY=simpletarot_offline_queue
```

---

## 🚢 Production Deployment

### Backend Deployment (Heroku/Railway/Render)

```bash
# 1. Create account on service
# 2. Set environment variables
# 3. Connect GitHub repo
# 4. Deploy:
#    - Service detects Node.js
#    - Runs: npm install && npm start
#    - Listens to PORT env variable

# Environment for Production:
NODE_ENV=production
MONGODB_ATLAS_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
JWT_SECRET=<generate-random-secret>
ALLOWED_ORIGINS=https://your-frontend.com
```

### Frontend Deployment (Vercel)

```bash
# 1. Push to GitHub
# 2. Connect to Vercel
# 3. Add environment variable:
#    NEXT_PUBLIC_API_URL=https://your-backend.com/api
# 4. Deploy (automatic on push)

# Or manual:
npm run build
vercel --prod
```

### MongoDB Setup

```bash
# Option 1: MongoDB Atlas (Cloud, Recommended)
# 1. Create account at mongodb.com/cloud/atlas
# 2. Create free tier cluster
# 3. Get connection string: mongodb+srv://...
# 4. Add to MONGODB_ATLAS_URI

# Option 2: Self-hosted MongoDB
# 1. Install MongoDB on server
# 2. Configure for remote access
# 3. Use: mongodb://user:pass@host:27017/dbname
```

---

## 🐛 Troubleshooting

### Backend Issues

**"Cannot find module" errors**
```bash
rm -rf node_modules package-lock.json
npm install
```

**MongoDB connection failed**
```bash
# Check if mongod is running
brew services list | grep mongodb

# Start MongoDB
brew services start mongodb-community

# Or use MongoDB Atlas
# Update MONGODB_ATLAS_URI in .env
```

**Port 5000 already in use**
```bash
# Find process
lsof -ti:5000

# Kill it
lsof -ti:5000 | xargs kill -9

# Or change port in .env
PORT=5001
```

### Frontend Issues

**"Cannot find module" errors**
```bash
rm -rf node_modules .next
npm install
npm run dev
```

**Cannot reach backend API**
```bash
# Check NEXT_PUBLIC_API_URL in .env.local
# Ensure backend is running on correct port
# Check CORS settings in backend app.js
# Verify allowed origins
```

**Auth token not persisting**
```bash
# Check: Application > Cookies
# JWT cookie should exist
# Check localStorage for 'jwt' key
# Clear browser cache and retry
```

**Comments not loading**
```bash
# Verify reading ID is correct
# Check: Network tab for GET /api/comments/{id}
# Ensure authenticated (token present)
# Check backend console for errors
```

---

## 📚 Additional Resources

### Documentation Files
- **Backend**: `backend/README.md` & `backend/ARCHITECTURE.md`
- **Frontend**: `frontend/README.md` & `frontend/ARCHITECTURE.md`
- **Quick Starts**: Backend/Frontend `QUICK_START.md`

### API Testing
- Use **Postman** to test endpoints
- Import collection from API documentation
- Set JWT token in headers/cookies

### Monitoring
- Backend: Check logs in terminal
- Frontend: Browser DevTools > Console
- Database: MongoDB Compass or Atlas UI

---

## 📋 Deployment Checklist

### Before Production
- [ ] Set NODE_ENV=production
- [ ] Change JWT_SECRET to strong random value
- [ ] Configure MONGODB_ATLAS_URI
- [ ] Set ALLOWED_ORIGINS to frontend domain
- [ ] Enable HTTPS for backend
- [ ] Update NEXT_PUBLIC_API_URL to production backend
- [ ] Run `npm run build` on frontend
- [ ] Test all features in production environment
- [ ] Set up error tracking (Sentry)
- [ ] Enable logging service
- [ ] Configure backups for MongoDB
- [ ] Set up CI/CD pipeline

### Post-Deployment
- [ ] Monitor error logs daily
- [ ] Check core functionality
- [ ] Test auth flow
- [ ] Verify API endpoints
- [ ] Monitor database performance
- [ ] Set up alerts for errors

---

## 🎓 Learning & Development

The codebase demonstrates:

✅ **Backend**
- RESTful API design
- Mongoose schema relationships
- Middleware patterns
- MongoDB aggregation pipelines
- Transaction support
- Rate limiting & security

✅ **Frontend**
- Next.js App Router structure
- State management with Zustand
- React Hook Form integration
- Zod validation schemas
- Custom hooks
- Error boundaries
- Offline-first architecture

✅ **Full Stack**
- JWT authentication flow
- Cookie-based session management
- Protected routes
- CORS configuration
- Error handling patterns
- Production deployment

---

**SimpleTarot is production-ready and follows industry best practices!** 🚀

For detailed information about specific features, see the individual README files in backend/ and frontend/ folders.
