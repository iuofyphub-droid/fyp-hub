# IUO FYP HUB - Setup & Quick Start Guide

## System Requirements

- **Node.js:** v16.0.0 or higher
- **MongoDB:** v4.4 or higher (local or Atlas)
- **npm:** v8.0.0 or higher
- **Disk Space:** Minimum 1GB free
- **RAM:** 4GB minimum recommended

## Installation Steps

### 1. Clone/Extract Project
```bash
cd "FYP HUB"
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Seed database (one-time only)
node seed.js

# Start development server
npm run dev
```

**Backend runs on:** `http://localhost:5000`

### 3. Frontend Setup (in new terminal)

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

**Frontend runs on:** `http://localhost:3000`

## Initial Login

1. Open browser: `http://localhost:3000`
2. Click "Login"
3. Use admin credentials:
   - **Email:** admin@iuofyphub.edu.ng
   - **Password:** Admin@2026

## First Steps

### As Admin
1. Log in with admin credentials
2. Visit `/admin` dashboard
3. Review the project statistics
4. Explore Users, Faculties, and Departments sections

### As Student
1. Create new account on Register page
2. Select Faculty and Department
3. Upload your first project
4. Check My Projects page

### As Public User
1. Visit home page
2. Click "Browse Projects" or "Search"
3. Filter by faculty, department, or year
4. Download approved projects (no login needed)

## Troubleshooting

### MongoDB Connection Failed
**Problem:** `MongooseError: Cannot connect to MongoDB`

**Solution:**
1. Verify MongoDB is running
2. Check connection string in `.env`
3. For MongoDB Atlas, ensure IP is whitelisted

### Port Already in Use
**Problem:** `EADDRINUSE: address already in use :::5000`

**Solution:**
```bash
# On Windows
netstat -ano | findstr :5000
taskkill /PID [PID] /F

# On Mac/Linux
lsof -i :5000
kill -9 [PID]
```

### Module Not Found
**Problem:** `Cannot find module...`

**Solution:**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### File Upload Not Working
**Problem:** `ENOENT: no such file or directory` for uploads

**Solution:**
1. Create uploads folder: `mkdir backend/uploads`
2. Check permissions: `chmod 755 backend/uploads`
3. Verify file size < 50MB

### CORS Error
**Problem:** `Access to XMLHttpRequest blocked by CORS`

**Solution:**
1. Check `FRONTEND_URL` in `backend/.env`
2. Verify it matches your frontend URL
3. Restart backend server

## Environment Configuration

### Backend (.env)
Edit `backend/.env` and update:
```env
# Production MongoDB
MONGODB_URI=YOUR_MONGODB_CONNECTION_STRING

# Change this in production!
JWT_SECRET=generate_a_32_char_random_string

# Update to your frontend URL
FRONTEND_URL=http://your-frontend-url.com
```

### Frontend
Edit `frontend/.env.local` and update:
```env
VITE_API_URL=http://your-backend-url/api
```

## Production Deployment

### Backend Deployment (Heroku/Railway)

1. Create `.env.production`:
```env
NODE_ENV=production
MONGODB_URI=your_production_mongodb_uri
JWT_SECRET=your_production_jwt_secret
FRONTEND_URL=https://your-frontend-domain.com
```

2. Deploy:
```bash
# Heroku
git push heroku main

# Railway
railway deploy
```

### Frontend Deployment (Vercel/Netlify)

1. Push to GitHub
2. Connect repository
3. Set environment variables:
```env
VITE_API_URL=https://your-api-domain.com/api
```
4. Deploy

## Database Backup

### MongoDB Local
```bash
# Backup
mongodump --db iuo-fyp-hub --out ./backup

# Restore
mongorestore ./backup
```

### MongoDB Atlas
- Use Atlas backup feature in web dashboard
- Regular automatic backups included

## Common Tasks

### Reset Admin Password
```bash
# Connect to MongoDB
mongo iuo-fyp-hub

# Update admin
db.users.updateOne(
  { email: "admin@iuofyphub.edu.ng" },
  { $set: { password: "NewHashedPassword" } }
)
```

### Clear All Data
```bash
# In backend directory
node -e "
const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/iuo-fyp-hub');
const models = require('./models'); // Import all models
Object.values(models).forEach(m => m.deleteMany({}));
"
```

### View Database
```bash
# Using MongoDB Compass
# Connection: mongodb://localhost:27017
# Database: iuo-fyp-hub
```

## Performance Optimization

1. **Enable Compression:** Already configured in Express
2. **Database Indexing:** Automatically created by Mongoose
3. **Caching:** Implement Redis for production
4. **CDN:** Use Cloudflare for static assets
5. **Monitoring:** Add Sentry for error tracking

## Monitoring & Logs

### Backend Logs
```bash
# Development (auto-logs to console)
npm run dev

# Check for errors
tail -f logs/error.log
```

### Frontend Debugging
- Open DevTools: F12
- Check Console for JavaScript errors
- Network tab for API requests

## Support Resources

- **MongoDB Docs:** https://docs.mongodb.com
- **Express Docs:** https://expressjs.com
- **React Docs:** https://react.dev
- **Tailwind CSS:** https://tailwindcss.com

## Next Steps

1. ✅ Backend & frontend running
2. 📋 Test with admin account
3. 👤 Create test student account
4. 📤 Upload a test project
5. ✔️ Approve the project as admin
6. 🌍 View on public search page

---

**Need Help?** Review the full documentation in `docs/README.md`
