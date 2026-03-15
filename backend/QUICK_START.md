# SimpleTarot Backend - Quick Reference

## 🚀 Start Here

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Configure Environment (Already Done!)
- `.env` file is ready to use
- Default settings work with local MongoDB
- For MongoDB Atlas, update `MONGODB_ATLAS_URI`

### Step 3: Start MongoDB
```bash
# macOS with Homebrew
brew services start mongodb-community

# Or manually
mongod
```

### Step 4: Run Server
```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

### Step 5: Test API
```bash
# Test server health
curl http://localhost:5000

# Register user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "test_user",
    "email": "test@example.com",
    "password": "password123",
    "passwordConfirm": "password123"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'

# Get all cards
curl http://localhost:5000/api/cards
```

---

## 📋 Complete File Checklist

### Configuration (3 files)
- [x] `.env` - Environment variables
- [x] `.env.example` - Reference template
- [x] `.gitignore` - Git ignore rules

### Root Level (2 files)
- [x] `package.json` - Dependencies and scripts
- [x] `README.md` - Full API documentation

### Documentation (2 files)
- [x] `ARCHITECTURE.md` - Project architecture
- [x] This file - Quick reference

### Source Code Structure

#### Config (2 files)
- [x] `src/config/database.js`
- [x] `src/config/jwt.js`

#### Models (4 files)
- [x] `src/models/User.js`
- [x] `src/models/TarotCard.js`
- [x] `src/models/Reading.js`
- [x] `src/models/Comment.js`

#### Controllers (5 files)
- [x] `src/controllers/authController.js`
- [x] `src/controllers/tarotController.js`
- [x] `src/controllers/readingController.js`
- [x] `src/controllers/commentController.js`
- [x] `src/controllers/systemController.js`

#### Services (4 files)
- [x] `src/services/authService.js`
- [x] `src/services/tarotService.js`
- [x] `src/services/readingService.js`
- [x] `src/services/commentService.js`

#### Middleware (6 files)
- [x] `src/middleware/protect.js`
- [x] `src/middleware/restrictTo.js`
- [x] `src/middleware/circuitBreaker.js`
- [x] `src/middleware/rateLimiter.js`
- [x] `src/middleware/errorHandler.js`
- [x] `src/middleware/notFoundHandler.js`

#### Routes (5 files)
- [x] `src/routes/authRoutes.js`
- [x] `src/routes/tarotRoutes.js`
- [x] `src/routes/readingRoutes.js`
- [x] `src/routes/commentRoutes.js`
- [x] `src/routes/systemRoutes.js`

#### Utils (3 files)
- [x] `src/utils/AppError.js`
- [x] `src/utils/catchAsync.js`
- [x] `src/utils/response.js`

#### Entry Points (2 files)
- [x] `src/app.js`
- [x] `src/server.js`

**Total: 43 files created ✅**

---

## 🔗 API Endpoints at a Glance

### Authentication
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | ❌ | Register new user |
| POST | `/api/auth/login` | ❌ | User login |
| POST | `/api/auth/logout` | ✅ | User logout |
| GET | `/api/auth/me` | ✅ | Current user profile |
| GET | `/api/auth/users` | ✅ | All users (admin) |

### Tarot Cards
| Method | Endpoint | Auth | Role | Description |
|--------|----------|------|------|-------------|
| GET | `/api/cards` | ❌ | Any | List all cards (paginated) |
| GET | `/api/cards/:id` | ❌ | Any | Get single card |
| POST | `/api/cards` | ✅ | Admin | Create card |
| PATCH | `/api/cards/:id` | ✅ | Admin | Update card |
| DELETE | `/api/cards/:id` | ✅ | Admin | Delete card |

### Readings
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/readings/draw` | ✅ | Draw random card |
| GET | `/api/readings` | ✅ | Reading history (paginated) |
| GET | `/api/readings/:id` | ✅ | Get single reading |
| DELETE | `/api/readings/:id` | ✅ | Delete reading |
| GET | `/api/readings/stats/me` | ✅ | User statistics |

### Comments
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/comments/:readingId` | ✅ | Create comment/reply |
| GET | `/api/comments/:readingId` | ✅ | Get reading comments |
| DELETE | `/api/comments/:commentId` | ✅ | Delete comment |

### System
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/system/info` | ❌ | System information |

---

## 🔐 Authentication Flow

1. **Register**
   ```
   POST /api/auth/register
   → Returns JWT in HTTP-only cookie
   ```

2. **Login**
   ```
   POST /api/auth/login
   → Returns JWT in HTTP-only cookie
   ```

3. **Protected Request**
   ```
   GET /api/auth/me
   Authorization: Bearer <token> OR Cookie: jwt=<token>
   ```

4. **Logout**
   ```
   POST /api/auth/logout
   → Clears JWT cookie
   ```

---

## 🛡️ Security Summary

| Feature | Status | Location |
|---------|--------|----------|
| JWT Authentication | ✅ | `protect.js`, `jwt.js` |
| HTTP-only Cookies | ✅ | `authController.js` |
| bcryptjs Hashing | ✅ | `User.js` |
| Login Brute Force | ✅ | `rateLimiter.js`, `User.js` |
| IP Abuse Detection | ✅ | `circuitBreaker.js` |
| Rate Limiting | ✅ | `rateLimiter.js` |
| Role-Based Access | ✅ | `restrictTo.js`, routes |
| Input Validation | ✅ | Models, Controllers |
| Error Handling | ✅ | `errorHandler.js` |
| Soft Delete | ✅ | All models |

---

## 🗄️ Database Setup

### MongoDB Local
```bash
# Install MongoDB (macOS)
brew install mongodb-community

# Start service
brew services start mongodb-community

# Connect to default database
mongo mongodb://localhost:27017/simple-tarot
```

### MongoDB Atlas (Cloud)
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create free cluster
3. Get connection string
4. Update `MONGODB_ATLAS_URI` in `.env`

---

## 📊 Development Tools

### Useful npm Scripts
```bash
npm run dev      # Start with hot reload
npm start        # Start production server
```

### Recommended Tools
- **Postman** - API testing
- **MongoDB Compass** - Database GUI
- **VS Code REST Client** - API testing in editor
- **Nodemon** - Already installed for dev

---

## 🐛 Troubleshooting

### "Cannot find module" error
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### "MongoDB connection failed"
```bash
# Check MongoDB is running
brew services list

# Start MongoDB
brew services start mongodb-community

# Or use MongoDB Atlas (update .env)
```

### "Port 5000 already in use"
```bash
# Change port in .env
PORT=5001

# Or kill existing process
lsof -ti:5000 | xargs kill -9
```

### "JWT verification failed"
```bash
# Ensure .env has JWT_SECRET
# Update JWT_SECRET to unique value
# Restart server and re-login
```

---

## 📈 Performance Tips

1. **Database Indexing** - Already added for queries
2. **Pagination** - Default 10 items, max 100
3. **Aggregation** - Pipeline used for statistics
4. **Transactions** - Used for critical operations
5. **Soft Delete** - Preserves data but filters automatically

---

## 🔄 Application Flow

```
HTTP Request
    ↓
CORS Middleware
    ↓
Rate Limiter / Circuit Breaker
    ↓
Body Parser
    ↓
Routes
    ↓
Protect Middleware (if needed)
    ↓
RestrictTo Middleware (if needed)
    ↓
Controller
    ↓
Service (Business Logic)
    ↓
Database Query
    ↓
Response Formatter
    ↓
HTTP Response
    ↓
ERROR → Global Error Handler
```

---

## 📚 Key Technologies

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM library
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-rate-limit** - Rate limiting
- **cors** - Cross-origin requests
- **morgan** - HTTP logging
- **cookie-parser** - Cookie handling
- **dotenv** - Environment variables

---

## 💡 Tips for Development

1. **Check server status**
   ```bash
   curl http://localhost:5000
   ```

2. **Test with Postman**
   - Import collection with all endpoints
   - Save tokens for quick reuse

3. **Monitor database**
   ```bash
   # Connect to MongoDB
   mongo
   use simple-tarot
   db.users.find()
   ```

4. **View error logs**
   - Server logs appear in terminal
   - Check `.env` NODE_ENV is 'development'

5. **Test protected routes**
   - First register/login to get token
   - Include token in Authorization header

---

## 🎯 Next Development Steps

1. **Create Frontend (React)**
   - Components for registration, login
   - Card list and drawing interface
   - Reading history and comments

2. **Add Tests**
   - Unit tests for services
   - Integration tests for routes
   - E2E tests with Postman

3. **Add Features**
   - Tarot card image library
   - User profiles with avatars
   - Email notifications
   - Search functionality

4. **Deploy**
   - Deploy to Heroku/Railway/Render
   - Set up CI/CD with GitHub Actions
   - Configure production database

---

## 📞 Support Resources

- **Node.js Docs**: https://nodejs.org/docs/
- **Express Docs**: https://expressjs.com/
- **MongoDB Docs**: https://docs.mongodb.com/
- **Mongoose Docs**: https://mongoosejs.com/
- **JWT Intro**: https://jwt.io/

---

**You're all set! 🚀 Happy coding!**
