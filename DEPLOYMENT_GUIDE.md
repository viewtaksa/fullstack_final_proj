# SimpleTarot - Deployment Guide

Complete guide for deploying SimpleTarot to production environments.

---

## 🌐 Deployment Platforms Overview

| Platform | Backend | Frontend | Database | Cost | Ease |
|----------|---------|----------|----------|------|------|
| **Vercel + Railway + Atlas** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | Free-$10/mo | Easy |
| **Heroku + Vercel + Atlas** | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | Free-$7/mo | Easy |
| **AWS + CloudFront** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | $2-20/mo | Hard |
| **DigitalOcean** | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | $4-20/mo | Medium |

**Recommended for Beginners**: Vercel (Frontend) + Railway (Backend) + MongoDB Atlas (Database)

---

## Option 1: Vercel + Railway + MongoDB Atlas (Recommended)

### Prerequisites
- GitHub account with SimpleTarot repository
- Vercel account (free)
- Railway account (free)
- MongoDB Atlas account (free)

### Step 1: Set Up MongoDB Atlas

```bash
# 1. Go to mongodb.com/cloud/atlas
# 2. Sign up / Log in
# 3. Create new project (e.g., "SimpleTarot")
# 4. Create free tier cluster
# 5. Configure:
#    - Cloud Provider: AWS
#    - Region: Closest to you (or us-east-1)
#    - Cluster Name: "simple-tarot"
# 6. Wait 5 minutes for deployment
# 7. Click "CONNECT"
# 8. Configure IP access:
#    - Add IP Address
#    - Select "Allow access from anywhere" (0.0.0.0/0)
#    - Confirm
# 9. Create database user:
#    - Username: simpletarot (or your choice)
#    - Password: Generate secure password
#    - Create user
# 10. Click "Drivers" and copy connection string:
#     mongodb+srv://simpletarot:PASSWORD@cluster.mongodb.net/simple-tarot?retryWrites=true&w=majority
# 11. Replace PASSWORD with your actual password
# 12. Save this string - you'll need it for backend deployment
```

### Step 2: Deploy Backend to Railway

```bash
# 1. Go to railway.app
# 2. Sign up with GitHub
# 3. Authorize Railway to access your GitHub repos
# 4. Click "+ New Project"
# 5. Select "GitHub Repo"
# 6. Search for and select your SimpleTarot repo
# 7. Select the "backend" directory (or configure later)
# 8. Wait for build to complete
# 9. Click the backend service card
# 10. Go to "Variables" tab
# 11. Add environment variables:
#     NODE_ENV: production
#     PORT: leave empty (Railway auto-assigns)
#     MONGODB_URI: mongodb+srv://simpletarot:PASSWORD@cluster.mongodb.net/simple-tarot
#     JWT_SECRET: (generate strong secret: openssl rand -base64 32)
#     JWT_EXPIRE: 7d
#     BCRYPT_ROUNDS: 10
#     MAX_LOGIN_ATTEMPTS: 5
#     ALLOWED_ORIGINS: https://your-frontend-domain.com (add after frontend is deployed)
# 12. Railway will auto-deploy on variable save
# 13. Get your backend URL:
#     - Services tab
#     - Domains section
#     - Auto-generated domain like: simple-tarot-production.up.railway.app
# 14. Copy this URL for frontend configuration
```

### Step 3: Deploy Frontend to Vercel

```bash
# 1. Go to vercel.com
# 2. Sign up / Log in with GitHub
# 3. Click "Import Project"
# 4. Select your SimpleTarot repository
# 5. Configure:
#    - Framework Preset: Next.js
#    - Root Directory: ./frontend
#    - Build Command: npm run build
#    - Output Directory: .next
# 6. Add Environment Variables:
#    NEXT_PUBLIC_API_URL: https://simple-tarot-production.up.railway.app/api
#    NEXT_PUBLIC_AUTH_TOKEN_KEY: jwt
#    NEXT_PUBLIC_ENABLE_OFFLINE_SYNC: true
# 7. Click "Deploy"
# 8. Wait for build (2-3 minutes)
# 9. Get your frontend URL from the dashboard
# 10. Update backend ALLOWED_ORIGINS with this URL
#     - Go back to Railway backend service
#     - Variables tab
#     - Update: ALLOWED_ORIGINS: https://your-vercel-domain.vercel.app
# 11. Railway will redeploy automatically
```

### Step 4: Verify Deployment

```bash
# Test frontend
curl https://your-vercel-domain.vercel.app
# Should return HTML

# Test backend
curl https://your-railway-backend.up.railway.app/api/system/info
# Should return JSON with system info

# Test auth endpoint
curl -X POST https://your-railway-backend.up.railway.app/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@example.com","password":"pass123"}'
# Should return success or validation error

# Test connection from frontend
# Go to https://your-vercel-domain.vercel.app/register
# Fill form and submit
# Should create user and redirect to dashboard
```

---

## Option 2: Heroku + Vercel + MongoDB Atlas

### Step 1: MongoDB Atlas Setup
(Same as Option 1 - Steps 1-3)

### Step 2: Deploy Backend to Heroku

```bash
# 1. Go to heroku.com
# 2. Sign up / Create account
# 3. Click "New" → "Create new app"
# 4. App name: simple-tarot-api (must be unique)
# 5. Region: Europe or USA (your choice)
# 6. Click "Create"
# 7. Go to "Deploy" tab
# 8. Connect to GitHub:
#    - Click "Connect to GitHub"
#    - Authorize Heroku
#    - Search for SimpleTarot repo
#    - Click "Connect"
# 9. Configure deployment:
#    - Enable "Automatic deploys from main"
# 10. Manually deploy:
#     - Click "Deploy Branch"
#     - Wait for build log
#     - Should show "Deployed to Heroku"
# 11. Go to "Settings" tab
# 12. Add "Config Vars":
#     NODE_ENV: production
#     MONGODB_URI: mongodb+srv://...
#     JWT_SECRET: (strong random)
#     JWT_EXPIRE: 7d
#     BCRYPT_ROUNDS: 10
#     ALLOWED_ORIGINS: (will update after frontend)
# 13. App URL: https://simple-tarot-api.herokuapp.com (or your app name)
```

**Note**: Heroku free tier was discontinued. Use Railway (free tier available) or paid alternative.

### Step 3: Deploy Frontend to Vercel
(Same as Option 1 - Steps 3-4)

---

## Option 3: Self-Hosted on DigitalOcean App Platform

### Step 1: Create DigitalOcean Account

```bash
# 1. Go to digitalocean.com
# 2. Sign up with email
# 3. Add payment method (can use free credits)
```

### Step 2: Deploy Backend

```bash
# 1. Go to "Apps" in DigitalOcean dashboard
# 2. Click "Create Apps"
# 3. Connect GitHub repository
# 4. Select SimpleTarot repo
# 5. DigitalOcean auto-detects Node.js
# 6. Configure:
#    - Service name: "backend"
#    - GitHub branch: main
#    - Source directory: backend
#    - Build command: npm install
#    - Run command: npm start
# 7. Add environment variables:
#    NODE_ENV: production
#    PORT: 8080
#    MONGODB_URI: (from Atlas)
#    JWT_SECRET: (generated)
#    ALLOWED_ORIGINS: (will update)
# 8. Choose plan: Starter ($12/month)
# 9. Click "Create"
# 10. Wait for deployment (5-10 min)
# 11. Copy app URL from dashboard
```

### Step 3: Deploy Frontend

```bash
# Repeat Step 2 but:
# - Service name: "frontend"
# - Source directory: frontend
# - Build command: npm run build
# - Run command: npm start
# - NEXT_PUBLIC_API_URL: https://backend-service-url.ondigitalocean.app/api
```

---

## Custom Domain Setup

### For Vercel (Frontend)

```bash
# 1. In Vercel dashboard, go to Project Settings → Domains
# 2. Add Domain
# 3. Enter your domain (e.g., app.example.com)
# 4. Vercel shows DNS records to add
# 5. Go to your domain registrar (GoDaddy, Namecheap, etc.)
# 6. Add CNAME record:
#    Name: app (or your subdomain)
#    Value: cname.vercel-dns.com
# 7. Wait 24 hours for DNS propagation
# 8. Vercel auto-issues SSL certificate
```

### For Railway/Heroku (Backend)

```bash
# 1. In Railway/Heroku settings → Custom Domains
# 2. Add Custom Domain
# 3. Enter domain (e.g., api.example.com)
# 4. Copy CNAME value provided
# 5. Add CNAME record at registrar:
#    Name: api
#    Value: (provided by Railway/Heroku)
# 6. Wait 24 hours for propagation
# 7. SSL auto-issued
```

---

## GitHub Actions CI/CD (Optional)

Create automatic testing and deployment:

### Backend CI/CD

Create `.github/workflows/backend-deploy.yml`:

```yaml
name: Deploy Backend

on:
  push:
    branches: [main]
    paths:
      - 'backend/**'

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy to Railway
        run: |
          npm install -g @railway/cli
          railway link ${{ secrets.RAILWAY_PROJECT_ID }}
          railway up --service backend
        env:
          RAILWAY_TOKEN: ${{ secrets.RAILWAY_TOKEN }}
```

Setup:
```bash
# 1. Get Railway token from: https://railway.app/account/tokens
# 2. Add as GitHub secret: RAILWAY_TOKEN
# 3. Get project ID from Railway dashboard
# 4. Add as GitHub secret: RAILWAY_PROJECT_ID
# 5. Push code changes
# 6. Automatic deployment happens!
```

---

## Production Best Practices

### Security Checklist

- [ ] **HTTPS Only**: All URLs should be https://
- [ ] **JWT Secret**: Use strong random secret (32+ characters)
- [ ] **CORS**: Only allow frontend domain
- [ ] **Rate Limiting**: Configured (5 attempts per 15 min for login)
- [ ] **Password Hashing**: Bcrypt with 10 salt rounds
- [ ] **Environment Variables**: Never commit .env files
- [ ] **Database**: White-list only deployment IP
- [ ] **Logs**: Monitor error logs regularly
- [ ] **Updates**: Keep dependencies updated

### Performance Optimization

```bash
# Frontend (Next.js)
npm run build
# Generates optimized bundle
# Output shows: Static (prerendered), Dynamic (SSR)

# Frontend Size Analysis
npm run build -- --profile
# Shows bundle size breakdown

# Backend (Node.js)
NODE_ENV=production npm start
# Disables debug logging
# Enables compression
```

### Monitoring & Logging

**Vercel**
- Dashboard shows deployments
- Logs visible in Deployments tab
- Real-time error tracking

**Railway**
- Dashboard shows build status
- Logs in Service details
- CPU/Memory graphs

**MongoDB Atlas**
- Charts showing query performance
- Slow query profiler
- Database monitoring

---

## Troubleshooting Deployment

### Frontend Won't Connect to Backend

```bash
# Check:
# 1. NEXT_PUBLIC_API_URL in Vercel dashboard
# 2. Backend ALLOWED_ORIGINS includes frontend URL
# 3. Backend is running and accessible
# 4. No CORS errors in browser console

# Test:
curl https://your-backend-url.com/api/system/info
# Should return JSON, not error
```

### Authentication Not Working

```bash
# Possible causes:
# 1. JWT_SECRET different between deployments
#    - Use same secret everywhere
# 2. Cookie not being sent
#    - Check: credentials: 'include' in Axios
# 3. Front/back on different domains
#    - Ensure withCredentials: true in API config
```

### Database Connection Failed

```bash
# MongoDB Atlas:
# 1. Check IP whitelist (0.0.0.0/0 for all)
# 2. Verify connection string is correct
# 3. Check database user password
# 4. Check MONGODB_URI in env variables

# Test connection:
# Add temporary logging in backend:
console.log('Attempting to connect to:', process.env.MONGODB_URI)
# Check logs for the connection string
```

### Build Fails

```bash
# Common causes:
# 1. Missing dependencies - run npm install locally first
# 2. Type errors - fix TS/JS errors
# 3. Environment variables missing - add to platform
# 4. Port conflicts - ensure PORT is not hardcoded

# Local test:
npm run build
# If this fails, deployment will too
```

---

## Cost Estimation

### Free Tier (Good for Development)

| Service | Free Tier | Limits |
|---------|-----------|--------|
| **Vercel** | ✅ Free | 6000 min/month build |
| **Railway** | ✅ $5/month | 500 hours compute |
| **MongoDB Atlas** | ✅ Free | 512MB storage |
| **GitHub** | ✅ Free | Unlimited repos |
| **Total** | **~$5/month** | Basic usage |

### Paid (Production Ready)

| Service | Cost | Specs |
|---------|------|-------|
| **Vercel Pro** | $20/month | Priority support |
| **Railway** | $5-20/month | 1GB RAM, autoscaling |
| **MongoDB** | $57/month | 10GB storage, dedicated |
| **Custom Domain** | $10-15/year | yoursite.com |
| **CDN (Optional)** | $0-20/month | Cloudflare |
| **Total** | **$60-130/month** | Production grade |

---

## Scaling Guide

### If You Hit Limits

**Users 0-100 (Current Setup)**
- Single Node.js instance
- Shared MongoDB
- Works fine ✅

**Users 100-1,000**
- Add Redis for caching
- Auto-scaling on Railway
- Upgrade MongoDB instance

**Users 1,000+**
- Multiple backend instances
- Load balancer (Nginx)
- Dedicated MongoDB cluster
- CDN for assets
- Consider microservices

---

## Rollback Procedures

### Vercel (Frontend)

```bash
# 1. In Deployments tab
# 2. Find previous deployment
# 3. Click "..."
# 4. Select "Promote to Production"
# 5. Automatic rollback complete (instant)
```

### Railway (Backend)

```bash
# 1. In Service details
# 2. Find previous build
# 3. Click "Redeploy"
# 4. Wait for build complete
```

### Manual Database Backup

```bash
# MongoDB Atlas -> Backup & Restore
# 1. Create snapshot before deployment
# 2. If needed, restore from snapshot
# 3. Takes 5-15 minutes
```

---

## Post-Deployment Checklist

- [ ] Test user registration
- [ ] Test user login
- [ ] Test card drawing
- [ ] Test reading history
- [ ] Test comments
- [ ] Test offline mode
- [ ] Test admin panel
- [ ] Monitor logs for errors
- [ ] Check database growth
- [ ] Test mobile responsiveness
- [ ] Verify SSL certificate (green lock)
- [ ] Test email notifications (if added)

---

**Deployment Complete!** Your SimpleTarot app is now live in production! 🎉

For support, check logs in your platform dashboard or GitHub Issues.
