# SimpleTarot - Quick Reference Card

Keep this handy while setting up SimpleTarot! 📋

---

## 🚀 Installation in 4 Steps

### Step 1: Clone & Navigate
```bash
# Navigate to your project folder
cd final-project

# You should see: backend/, frontend/, and various .md files
ls -la
```

### Step 2: Backend Setup (Terminal 1)
```bash
cd backend
npm install
cp .env.example .env

# Edit .env - set these values:
# NODE_ENV=development
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/simple-tarot
# JWT_SECRET=your_secret (generate: node -e "console.log(Math.random().toString(36).slice(2))")

# Make sure MongoDB is running, then:
npm run dev

# You should see: ✅ Server running on port 5000
```

### Step 3: Frontend Setup (Terminal 2)
```bash
cd frontend
npm install
cp .env.example .env.local

# Edit .env.local - set:
# NEXT_PUBLIC_API_URL=http://localhost:5000/api

npm run dev

# You should see: ▲ Next.js 14.0.0
```

### Step 4: Test It
```
1. Open http://localhost:3000 in browser
2. Click "Register"
3. Fill form & submit
4. Login with credentials
5. Click "Draw Card"
6. Enjoy! 🎉
```

---

## 📊 Port Reference

| Service | URL | Check Command |
|---------|-----|---|
| **Backend** | http://localhost:5000 | `curl http://localhost:5000/api/system/info` |
| **Frontend** | http://localhost:3000 | Open in browser ✓ |
| **MongoDB** | localhost:27017 | `mongo --version` or `mongod` |

---

## 🔧 Environment Variables Checklist

### Backend (.env)
- [ ] NODE_ENV=development
- [ ] PORT=5000
- [ ] MONGODB_URI=mongodb://...
- [ ] JWT_SECRET=your_secret_here
- [ ] JWT_EXPIRE=7d
- [ ] BCRYPT_ROUNDS=10

### Frontend (.env.local)
- [ ] NEXT_PUBLIC_API_URL=http://localhost:5000/api
- [ ] NEXT_PUBLIC_ENABLE_OFFLINE_SYNC=true

---

## 🧪 Quick Test Checklist

After installation, test these features:

### Authentication
- [ ] Register new account at /register
- [ ] Login with credentials at /login
- [ ] See dashboard after login
- [ ] Logout works (clears token)

### Drawing Cards
- [ ] Click "Draw Card" on /draw
- [ ] See random card displayed
- [ ] Card shows upright/reversed
- [ ] Click "Draw Again" works

### History & Comments
- [ ] Go to /history
- [ ] See your past readings
- [ ] Click "Comments" on a reading
- [ ] Add a comment
- [ ] Reply to comment (max 2 levels)

### Offline Mode
- [ ] Open DevTools (F12)
- [ ] Go to Network tab
- [ ] Set to "Offline"
- [ ] Try to draw a card
- [ ] See "Offline" indicator
- [ ] Come back online
- [ ] See card appear (synced)

### Admin (if you're admin)
- [ ] Go to /admin
- [ ] See card creation form
- [ ] Click "+ Add Card"
- [ ] Fill form & create
- [ ] Card appears in grid
- [ ] Click "Edit", make change, save
- [ ] Click "Delete", confirm

---

## 🐛 Troubleshooting Quick Fix

### "Cannot find module" errors
```bash
rm -rf node_modules package-lock.json
npm install
```

### "Cannot connect to database"
```bash
# Check MongoDB is running:
brew services list | grep mongodb
# Or: brew services start mongodb-community
```

### "Backend not responding"
```bash
# Kill process using port 5000:
lsof -ti:5000 | xargs kill -9
# Restart:
npm run dev
```

### "API calls fail in frontend"
```bash
# Check backend is running at :5000
curl http://localhost:5000/api/system/info

# Check .env.local has correct API_URL
cat .env.local | grep NEXT_PUBLIC_API_URL

# Check browser console for errors (F12)
```

### "Offline mode not working"
```bash
# Check if offline store initialized:
# Open DevTools → Application → Local Storage
# Look for 'simpletarot_offline_queue' key

# Check if event listeners attached:
# DevTools → Console: navigator.onLine
# Should be true or false
```

---

## 📚 Documentation Map

**Getting Started**: This file (you are here)

**In-Depth Guides**:
- 📘 [README.md](../README.md) - Project overview & features
- 📗 [INTEGRATION_GUIDE.md](../INTEGRATION_GUIDE.md) - Complete integration guide
- 📙 [DEPLOYMENT_GUIDE.md](../DEPLOYMENT_GUIDE.md) - Production deployment
- 📕 [PROJECT_SUMMARY.md](../PROJECT_SUMMARY.md) - Completion summary

**Backend Specifics**:
- [backend/README.md](../backend/README.md)
- [backend/ARCHITECTURE.md](../backend/ARCHITECTURE.md)
- [backend/QUICK_START.md](../backend/QUICK_START.md)

**Frontend Specifics**:
- [frontend/README.md](../frontend/README.md)
- [frontend/ARCHITECTURE.md](../frontend/ARCHITECTURE.md)
- [frontend/QUICK_START.md](../frontend/QUICK_START.md)

---

## 🔑 Key Features at a Glance

| Feature | Frontend Path | Backend Endpoint | Status |
|---------|---|---|---|
| **Register** | /register | POST /api/auth/register | ✅ |
| **Login** | /login | POST /api/auth/login | ✅ |
| **Dashboard** | /dashboard | GET /api/readings/stats/me | ✅ |
| **Draw Card** | /draw | POST /api/readings/draw | ✅ |
| **History** | /history | GET /api/readings?page=1 | ✅ |
| **Comments** | /history (toggle) | POST/GET /api/comments/{id} | ✅ |
| **Admin Panel** | /admin | POST/PATCH/DELETE /api/cards | ✅ |
| **Offline Mode** | (global) | localStorage queue | ✅ |

---

## 🚢 Deployment Quick Reference

### Free Tier (5 minutes each)
```
1. MongoDB Atlas at mongodb.com/cloud/atlas
   └─ Create free cluster, copy connection string

2. Railway at railway.app
   └─ Connect GitHub, set env vars, deploy backend

3. Vercel at vercel.com
   └─ Connect GitHub, set env vars, deploy frontend

Done! Your app is live! 🚀
```

### Production URLs (after deployment)
```
Frontend: https://your-app.vercel.app
Backend:  https://your-app.up.railway.app/api
Database: MongoDB Atlas (connection from Railway)
```

---

## 💡 Pro Tips

### Development
- **Hot Reload**: Changes auto-refresh in both frontend & backend
- **Console Errors**: F12 in browser shows frontend errors
- **Network Tab**: F12 → Network shows all API calls
- **Database**: Use MongoDB Compass to view/edit data locally
- **Stop Server**: Ctrl+C in terminal

### Debugging
- **Frontend Errors**: Check browser console (F12)
- **Backend Errors**: Check terminal where `npm run dev` runs
- **API Calls**: See in DevTools → Network tab
- **Auth Issues**: Check Cookies: Application → Cookies → jwt

### Common Commands
```bash
# Backend
npm run dev          # Development server
npm start           # Production server
npm test            # Run tests (if setup)

# Frontend
npm run dev         # Development server
npm run build       # Build for production
npm run lint        # Check code quality
```

---

## 📞 When You're Stuck

**Step 1**: Search this quick reference card (Cmd/Ctrl+F)

**Step 2**: Check the relevant documentation:
- Auth issues? → [INTEGRATION_GUIDE.md - Authentication](../INTEGRATION_GUIDE.md)
- API issues? → [INTEGRATION_GUIDE.md - API Endpoints](../INTEGRATION_GUIDE.md)
- Deployment issues? → [DEPLOYMENT_GUIDE.md - Troubleshooting](../DEPLOYMENT_GUIDE.md)

**Step 3**: Check individual README in backend/ or frontend/

**Step 4**: Look at error message in console or terminal
- Note the exact error
- Search for it in documentation

---

## ✅ Setup Completion Checklist

After following the "Installation in 4 Steps":

- [ ] Backend running on localhost:5000
- [ ] Frontend running on localhost:3000
- [ ] Can access http://localhost:3000 in browser
- [ ] Can register new account
- [ ] Can login with account
- [ ] Can draw a card
- [ ] Can view history
- [ ] Can add comment
- [ ] Offline mode works (tested)
- [ ] All 6 pages accessible

**If all checked**: Congratulations! SimpleTarot is ready to use! 🎉

---

## 🎯 What's Next?

### To Learn More
- Read [README.md](../README.md) for project overview
- Read [INTEGRATION_GUIDE.md](../INTEGRATION_GUIDE.md) for detailed workflows
- Check individual architecture docs (backend/frontend)
- Explore the code at your own pace

### To Deploy
- Follow [DEPLOYMENT_GUIDE.md](../DEPLOYMENT_GUIDE.md)
- Takes about 30 minutes
- Fully free tier available

### To Extend Features
- See "Next Steps" in [PROJECT_SUMMARY.md](../PROJECT_SUMMARY.md)
- Suggested enhancements ranging from quick wins to major features

---

## 🆘 Quick Fixes by Error Type

**"Port already in use"**
```bash
lsof -ti:5000 | xargs kill -9  # Free port 5000
npm run dev  # Restart
```

**"npm: command not found"**
```bash
# Install Node.js from nodejs.org
# Then restart terminal
npm --version  # Should show version
```

**"Connect ECONNREFUSED"**
```bash
# Backend not running in other terminal
# Start it: cd backend && npm run dev
```

**"401 Unauthorized"**
```bash
# Not logged in or token expired
# Clear cookies: DevTools → Application → Cookies → Delete 'jwt'
# Login again
```

**"CORS error"**
```bash
# Backend not running or wrong API_URL
# Check NEXT_PUBLIC_API_URL in frontend/.env.local
# Make sure backend is on port 5000
curl http://localhost:5000/api/system/info  # Should work
```

---

# 🎉 Ready to Start?

### Right Now: Development
```bash
# Terminal 1
cd backend && npm run dev

# Terminal 2
cd frontend && npm run dev

# Browser
http://localhost:3000
```

### Next Week: Production
```bash
# Follow DEPLOYMENT_GUIDE.md
# Takes 30 minutes with free tier
```

---

**Great! You have everything you need. Enjoy SimpleTarot!** ✨

*For questions, refer to the appropriate documentation file above.*
