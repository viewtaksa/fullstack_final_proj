# SimpleTarot Frontend - Quick Start Guide

## 🚀 Getting Started

### Installation
```bash
cd frontend
npm install
```

### Environment Setup
```bash
cp .env.example .env.local
```

### Start Development Server
```bash
npm run dev
```

Visit `http://localhost:3000`

## 📁 Folder Overview

| Folder | Purpose |
|--------|---------|
| `app/` | Next.js pages (App Router) |
| `components/` | Reusable React components |
| `services/` | API service functions |
| `store/` | Zustand state management |
| `lib/` | Utilities & validation |
| `hooks/` | Custom React hooks |
| `styles/` | Global CSS |

## 🔐 Authentication

### Register
1. Go to `/register`
2. Fill form (username, email, password)
3. Automatically logs in & redirects to dashboard

### Login
1. Go to `/login`
2. Enter email & password
3. Redirects to dashboard on success

### Logout
- Click logout button in header
- Clears token & redirects to login

## 🎴 Core Features

### Draw Card
- Navigate to `/draw`
- Click "Draw My Card" button
- See card meaning & details
- Option to "View & Comment"

### View History
- Navigate to `/history`
- Browse all your readings
- Click "Comments" to view discussion
- Delete readings if desired

### Dashboard
- Navigate to `/dashboard`
- See your top drawn cards
- View reading count
- Quick links to draw & history

### Comments
- Click "Comments" on any reading
- Add top-level comments
- Reply to existing comments
- Delete your own comments

### Admin (if admin user)
- Navigate to `/admin`
- Create new tarot cards
- Edit card details
- Delete cards
- Full card library management

## 🌐 API Integration

All API calls use services in `services/index.js`:

```js
import { readingService, commentService, cardService } from '@/services';

// Draw card
await readingService.drawCard();

// Get history
await readingService.getHistory(page, limit);

// Create comment
await commentService.createComment(readingId, { content, parentCommentId });

// Get statistics
await readingService.getStatistics();
```

## 📱 Responsive Design

- **Mobile**: Single column, full width
- **Tablet**: Two columns
- **Desktop**: Three columns with navigation
- Always optimized for usability

## 🎨 Dark Theme

- Dark gradient background (purple-to-black)
- Glassmorphism effects (blur + transparency)
- Purple accent color for interactive elements
- High contrast for readability

## 🔌 Offline Support

- Automatically detects network state
- Queues actions when offline
- Shows offline indicator
- Syncs when connection returns
- No data loss

## ⚡ Performance

- Next.js automatic code splitting
- Skeleton loading screens
- Debounced search
- Optimized images
- CSS purging via Tailwind

## 🛠️ Development Tips

### Add New Page
1. Create file in `app/(protected)/yourpage/page.js`
2. Import `useInitializeAuth` hook
3. Use `Header` and `Card` components
4. Add to navigation in `Header.js`

### Add New Component
1. Create in `components/yourfolder/YourComponent.js`
2. Mark as `'use client'` if interactive
3. Import and use in pages

### Add API Service
1. Add function in `services/index.js`
2. Use in components via import
3. Handle errors with try-catch

### Add Store
1. Create in `store/yourstore.js`
2. Use `zustand` create function
3. Import and use in components

## 🐛 Troubleshooting

### "Cannot find module"
```bash
rm -rf node_modules .next
npm install
npm run dev
```

### Server Error at Startup
- Check `.env.local` has `NEXT_PUBLIC_API_URL`
- Ensure backend is running on port 5000
- Check browser console for errors

### Form Not Submitting
- Check validation errors below inputs
- Verify all required fields filled
- Check browser console for API errors

### Comments Not Loading
- Check reading ID is correct
- Verify you're authenticated
- Check backend has comment data

### Offline Doesn't Work
- Browser must support Service Workers
- Check DevTools > Application > Service Workers
- Manually toggle offline in DevTools

## 📚 Common Tasks

### Change API URL
Edit `.env.local`:
```
NEXT_PUBLIC_API_URL=http://your-backend.com/api
```

### Modify Colors
Edit `tailwind.config.js` in `theme.extend.colors`

### Add Loading Skeleton
Import from `@/components/common/Skeleton`

### Format Dates
Use `formatDate()` from `@/lib/utils`

### Validate Forms
Use schemas from `@/lib/validation`

## 🚢 Deployment

### Build for Production
```bash
npm run build
npm start
```

### Deploy to Vercel
```bash
npm i -g vercel
vercel
```

### Deploy to Other Platforms
- Set environment variables
- Run `npm run build`
- Serve `next start`

## 📖 File Examples

### Create New Page
```js
'use client';

import { useInitializeAuth } from '@/hooks/useInitializeAuth';
import { Card, Button } from '@/components/common';

export default function MyPage() {
  useInitializeAuth();
  
  return (
    <div className="min-h-screen pb-12">
      <div className="max-w-4xl mx-auto px-4 pt-12">
        <h1 className="text-4xl font-bold mb-8">My Page</h1>
        <Card>
          <p>Content here</p>
        </Card>
      </div>
    </div>
  );
}
```

### Create New Service
```js
import api from './api';

export const myService = {
  getAll: () => api.get('/endpoint'),
  getOne: (id) => api.get(`/endpoint/${id}`),
  create: (data) => api.post('/endpoint', data),
  update: (id, data) => api.patch(`/endpoint/${id}`, data),
  delete: (id) => api.delete(`/endpoint/${id}`);
};
```

## ✅ Checklist for New Features

- [ ] Create page component
- [ ] Add API service function
- [ ] Add Zod validation schema
- [ ] Add to Header navigation
- [ ] Test authentication
- [ ] Test offline sync
- [ ] Test error handling
- [ ] Test on mobile
- [ ] Test loading states
- [ ] Update documentation

---

**Happy coding! 🚀**
