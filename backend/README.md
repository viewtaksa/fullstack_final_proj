# SimpleTarot Backend API Documentation

## 🔮 Overview
SimpleTarot is a production-ready MERN backend for tarot card readings with user authentication, card management, and nested comments.

## 🚀 Getting Started

### Prerequisites
- Node.js 14+
- MongoDB 4.4+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Configure your environment variables
# Edit .env and add MongoDB connection string and JWT secret
```

### Running the Server

```bash
# Development with auto-reload
npm run dev

# Production
npm start
```

## 🏗️ Project Structure

```
src/
├── config/              # Database & JWT configuration
│   ├── database.js
│   └── jwt.js
├── controllers/         # Request handlers
│   ├── authController.js
│   ├── tarotController.js
│   ├── readingController.js
│   ├── commentController.js
│   └── systemController.js
├── middleware/          # Express middleware
│   ├── protect.js (JWT verification)
│   ├── restrictTo.js (Role-based access)
│   ├── circuitBreaker.js (IP abuse protection)
│   ├── rateLimiter.js (Brute-force protection)
│   ├── errorHandler.js (Global error handling)
│   └── notFoundHandler.js (404 handling)
├── models/              # Mongoose schemas
│   ├── User.js
│   ├── TarotCard.js
│   ├── Reading.js
│   └── Comment.js
├── routes/              # API endpoints
│   ├── authRoutes.js
│   ├── tarotRoutes.js
│   ├── readingRoutes.js
│   ├── commentRoutes.js
│   └── systemRoutes.js
├── services/            # Business logic
│   ├── authService.js
│   ├── tarotService.js
│   ├── readingService.js
│   └── commentService.js
├── utils/               # Utility functions
│   ├── AppError.js (Custom error class)
│   ├── catchAsync.js (Async wrapper)
│   └── response.js (Standardized responses)
├── app.js               # Express app setup
└── server.js            # Server entry point
```

## 🔐 Authentication

JWT tokens are stored in **HTTP-only cookies** for security.

### Register
```
POST /api/auth/register
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "securePass123",
  "passwordConfirm": "securePass123"
}

Response: 201
{
  "status": "success",
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "60d5ec49f1b2c4a8c8f8e1a1",
      "username": "john_doe",
      "email": "john@example.com",
      "role": "user"
    }
  }
}
```

### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securePass123"
}

Response: 200
{
  "status": "success",
  "message": "User logged in successfully",
  "data": {
    "user": {
      "id": "60d5ec49f1b2c4a8c8f8e1a1",
      "username": "john_doe",
      "email": "john@example.com",
      "role": "user"
    }
  }
}
```

### Get Current User
```
GET /api/auth/me
Authorization: Bearer <token> or Cookie: jwt=<token>

Response: 200
{
  "status": "success",
  "message": "User retrieved successfully",
  "data": {
    "user": { ... }
  }
}
```

### Logout
```
POST /api/auth/logout
Authorization: Bearer <token>

Response: 200
{
  "status": "success",
  "message": "User logged out successfully"
}
```

## 🃏 Tarot Cards

### Get All Cards (Paginated)
```
GET /api/cards?page=1&limit=10

Response: 200
{
  "status": "success",
  "message": "Cards retrieved successfully",
  "data": {
    "cards": [
      {
        "_id": "60d5ec49f1b2c4a8c8f8e1a2",
        "name": "The Magician",
        "arcana": "Major",
        "suit": "None",
        "number": 1,
        "meaning": {
          "upright": "Resourcefulness, power, inspired action",
          "reversed": "Manipulation, poor planning, untapped talents"
        },
        "description": "...",
        "image": "...",
        "keywords": ["power", "resourcefulness", "action"]
      }
    ],
    "pagination": {
      "total": 78,
      "page": 1,
      "limit": 10,
      "pages": 8
    }
  }
}
```

### Get Single Card
```
GET /api/cards/:id

Response: 200
{
  "status": "success",
  "message": "Card retrieved successfully",
  "data": {
    "card": { ... }
  }
}
```

### Create Card (Admin Only)
```
POST /api/cards
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "name": "The Fool",
  "arcana": "Major",
  "suit": "None",
  "number": 0,
  "meaning": {
    "upright": "Innocence, new beginnings, spontaneity",
    "reversed": "Recklessness, lack of planning, naivety"
  },
  "description": "The Fool represents new beginnings...",
  "image": "https://example.com/fool.jpg",
  "keywords": ["new beginning", "innocence", "adventure"]
}

Response: 201
{
  "status": "success",
  "message": "Card created successfully",
  "data": {
    "card": { ... }
  }
}
```

### Update Card (Admin Only)
```
PATCH /api/cards/:id
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "name": "The Magician Updated"
}

Response: 200
{
  "status": "success",
  "message": "Card updated successfully",
  "data": {
    "card": { ... }
  }
}
```

### Delete Card (Admin Only)
```
DELETE /api/cards/:id?hard=false
Authorization: Bearer <admin_token>

Response: 200
{
  "status": "success",
  "message": "Card deleted successfully"
}

Query Parameters:
- hard=true: Permanent deletion from database
- hard=false (default): Soft delete (set isDeleted flag)
```

## 📖 Readings

### Draw a Card
```
POST /api/readings/draw
Authorization: Bearer <token>
Content-Type: application/json

{
  "notes": "Morning reading for clarity" (optional)
}

Response: 201
{
  "status": "success",
  "message": "Card drawn successfully",
  "data": {
    "reading": {
      "_id": "60d5ec49f1b2c4a8c8f8e1a3",
      "userId": "60d5ec49f1b2c4a8c8f8e1a1",
      "cardId": {
        "_id": "60d5ec49f1b2c4a8c8f8e1a2",
        "name": "The Magician",
        ...
      },
      "isReversed": false,
      "createdAt": "2024-02-23T10:30:00Z"
    }
  }
}
```

### Get Reading History (Paginated)
```
GET /api/readings?page=1&limit=10
Authorization: Bearer <token>

Response: 200
{
  "status": "success",
  "message": "Reading history retrieved successfully",
  "data": {
    "readings": [ ... ],
    "pagination": {
      "total": 25,
      "page": 1,
      "limit": 10,
      "pages": 3
    }
  }
}
```

### Get Single Reading
```
GET /api/readings/:id
Authorization: Bearer <token>

Response: 200
{
  "status": "success",
  "message": "Reading retrieved successfully",
  "data": {
    "reading": { ... }
  }
}
```

### Delete Reading
```
DELETE /api/readings/:id?hard=false
Authorization: Bearer <token>

Response: 200
{
  "status": "success",
  "message": "Reading deleted successfully"
}

Query Parameters:
- hard=true: Hard delete (removes reading and all comments)
- hard=false (default): Soft delete
```

### Get User Statistics
```
GET /api/readings/stats/me
Authorization: Bearer <token>

Response: 200
{
  "status": "success",
  "message": "Statistics retrieved successfully",
  "data": {
    "statistics": [
      {
        "cardId": "60d5ec49f1b2c4a8c8f8e1a2",
        "cardName": "The Magician",
        "count": 5,
        "arcana": "Major"
      },
      {
        "cardId": "60d5ec49f1b2c4a8c8f8e1a4",
        "cardName": "The Fool",
        "count": 3,
        "arcana": "Major"
      }
    ]
  }
}
```

## 💬 Comments (2-Level Nested)

### Create Comment
```
POST /api/comments/:readingId
Authorization: Bearer <token>
Content-Type: application/json

{
  "content": "This reading is very insightful!",
  "parentCommentId": null (null for top-level, or parent comment ID for replies)
}

Response: 201
{
  "status": "success",
  "message": "Comment created successfully",
  "data": {
    "comment": {
      "_id": "60d5ec49f1b2c4a8c8f8e1a5",
      "readingId": "60d5ec49f1b2c4a8c8f8e1a3",
      "userId": {
        "_id": "60d5ec49f1b2c4a8c8f8e1a1",
        "username": "john_doe"
      },
      "content": "This reading is very insightful!",
      "parentCommentId": null,
      "replies": [],
      "createdAt": "2024-02-23T10:35:00Z"
    }
  }
}
```

### Get Comments for a Reading
```
GET /api/comments/:readingId
Authorization: Bearer <token>

Response: 200
{
  "status": "success",
  "message": "Comments retrieved successfully",
  "data": {
    "comments": [
      {
        "_id": "parent-id",
        "content": "Great reading!",
        "userId": { "username": "user1" },
        "replies": [
          {
            "_id": "reply-id",
            "content": "I agree!",
            "userId": { "username": "user2" },
            "createdAt": "..."
          }
        ],
        "createdAt": "..."
      }
    ],
    "total": 5
  }
}
```

### Delete Comment
```
DELETE /api/comments/:commentId?hard=false
Authorization: Bearer <token>

Response: 200
{
  "status": "success",
  "message": "Comment deleted successfully"
}

Query Parameters:
- hard=true: Permanent deletion
- hard=false (default): Soft delete

Note: Deleting a parent comment also deletes all its replies
```

## 📊 System Info

### Get System Information
```
GET /api/system/info

Response: 200
{
  "status": "success",
  "message": "System information retrieved successfully",
  "data": {
    "systemInfo": {
      "platform": "darwin",
      "architecture": "arm64",
      "cpus": 8,
      "totalMemory": 16,
      "freeMemory": 8.5,
      "uptime": 2.5,
      "hostname": "MacBook-Pro",
      "loadAverage": [1.5, 1.2, 0.8],
      "nodeVersion": "v18.12.0",
      "environment": "development"
    }
  }
}
```

## 🔒 Security Features

1. **JWT Authentication**
   - HTTP-only cookies (XSS protection)
   - Configurable expiration (default 7 days)

2. **Password Security**
   - bcryptjs hashing with 10 rounds
   - Minimum 6 characters requirement
   - Pattern validation for emails

3. **Brute Force Protection**
   - Max 5 login attempts per IP per 15 minutes
   - Account lock for 15 minutes after 5 failed attempts
   - Rate limiting on general API (100 requests/15 min)

4. **Circuit Breaker**
   - IP abuse detection
   - Blocks IP after threshold exceeded
   - Configurable threshold and timeout

5. **Role-Based Access Control**
   - User and Admin roles
   - Admin-only endpoints for card management
   - User data isolation

6. **Input Validation**
   - Server-side validation on all inputs
   - Mongoose schema validation
   - Email format validation

7. **Soft Delete**
   - Preserves data integrity
   - Active() query helper
   - Configurable hard delete option

## 📝 Environment Variables

See `.env.example` for all available options:

```env
# Server
NODE_ENV=development
PORT=5000

# Database
MONGODB_ATLAS_URI=mongodb+srv://...
MONGODB_URI=mongodb://localhost:27017/simple-tarot

# JWT
JWT_SECRET=your_super_secret_key
JWT_EXPIRE=7d

# Security
BCRYPT_ROUNDS=10
MAX_LOGIN_ATTEMPTS=5

# CORS
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5000

# Rate Limiting
CIRCUIT_BREAKER_THRESHOLD=5
CIRCUIT_BREAKER_TIMEOUT=60000
```

## 🛠️ Technology Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT with HTTP-only cookies
- **Password Hashing**: bcryptjs
- **Rate Limiting**: express-rate-limit
- **CORS**: cors
- **Logging**: morgan
- **Environment**: dotenv

## 📚 Key Features

✅ User registration and authentication
✅ JWT-based authorization with HTTP-only cookies
✅ Tarot card CRUD (admin only)
✅ Card drawing with random selection
✅ Reading history with pagination
✅ User statistics and global statistics
✅ 2-level nested comments on readings
✅ Brute-force protection
✅ Circuit breaker for IP abuse prevention
✅ Soft and hard delete operations
✅ Comprehensive error handling
✅ Production-ready architecture

## 🤝 Contributing

This is a educational project. All code follows industry best practices and is production-ready.

## 📄 License

ISC

---

**Built with ❤️ for SimpleTarot**
