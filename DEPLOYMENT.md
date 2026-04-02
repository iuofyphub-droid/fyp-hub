# IUO FYP HUB - Production Deployment Guide

## Pre-Deployment Checklist

### Security
- [ ] Change all default credentials (admin email/password)
- [ ] Set strong JWT_SECRET (32+ characters)
- [ ] Enable HTTPS/SSL on domain
- [ ] Set NODE_ENV=production
- [ ] Review CORS settings - whitelist your domain only
- [ ] Update FRONTEND_URL to production domain
- [ ] Ensure .env file is NOT in git repository
- [ ] Enable rate limiting (already configured)
- [ ] Helmet.js enabled (already configured)

### Database
- [ ] MongoDB Atlas cluster is set up and tested
- [ ] Database backups are configured
- [ ] Connection string uses production database
- [ ] Network access is properly whitelisted (not 0.0.0.0/0 in production)
- [ ] Database user has minimal required permissions

### Email
- [ ] Gmail SMTP is configured (or alternative email service)
- [ ] Test email sending before going live
- [ ] Set up email logging/monitoring

### Frontend
- [ ] Build optimization complete
- [ ] Environment variables configured
- [ ] API_URL points to production backend
- [ ] Error pages tested (404, 500)
- [ ] All features tested in production-like environment

### Files & Data
- [ ] File upload size limits are appropriate
- [ ] Upload directory has sufficient disk space
- [ ] File upload path is writable by server process

---

## Deployment Platforms

### Option 1: Railway.app (Recommended for Beginners)

**Advantages:** Easy setup, auto-deploy from Git, free tier available

**Steps:**
1. Create Railway account at https://railway.app
2. Connect your GitHub repository
3. Set environment variables in Railway dashboard
4. Railway auto-detects and deploys Node.js app
5. Database can be added from Railway plugins

**Cost:** Free tier includes $5 monthly credit, then $0.50 per hour usage

### Option 2: Render.com

**Advantages:** Free tier, good for small projects, PostgreSQL included

**Steps:**
1. Deploy backend: https://render.com/docs/deploy-node
2. Deploy frontend: https://render.com/docs/deploy-next-js
3. Set environment variables
4. Configure MongoDB connection

**Cost:** Free tier available (goes to sleep after 15 minutes idle)

### Option 3: Heroku (Legacy but Stable)

**Note:** Heroku removed free tier in November 2022

**Cost:** Starts at $7/month

### Option 4: Self-Hosted (AWS, DigitalOcean, Linode)

**For experienced developers only**

---

## Deployment Steps

### Step 1: Prepare Backend

```bash
# 1. Ensure all dependencies are installed
npm install

# 2. Verify .env is in .gitignore
echo ".env" >> .gitignore

# 3. Set production environment variables:
PORT=5000
NODE_ENV=production
MONGODB_URI=<your-production-mongodb-uri>
JWT_SECRET=<strong-random-32-character-string>
FRONTEND_URL=https://yourdomain.com
GMAIL_EMAIL=your-email@gmail.com
GMAIL_APP_PASSWORD=your-app-password
```

### Step 2: Prepare Frontend

```bash
cd frontend

# 1. Create .env.production with production API URL
VITE_API_URL=https://api.yourdomain.com/api

# 2. Build for production
npm run build

# 3. Test production build locally
npm run preview
```

### Step 3: Deploy to Railway (Example)

```bash
# 1. Install Railway CLI
npm install -g @railway/cli

# 2. Login to Railway
railway login

# 3. Create new project
railway init

# 4. Set environment variables
railway variables set NODE_ENV=production
railway variables set MONGODB_URI=mongodb+srv://...
railway variables set JWT_SECRET=<your-secret>
railway variables set FRONTEND_URL=https://yourdomain.com
railway variables set GMAIL_EMAIL=your-email@gmail.com
railway variables set GMAIL_APP_PASSWORD=your-password

# 5. Deploy
railway up
```

### Step 4: Setup Database

**MongoDB Atlas (Cloud):**
1. Create cluster on MongoDB Atlas
2. Create database user with strong password
3. Configure network access (whitelist your server IP)
4. Get connection string
5. Update MONGODB_URI in production environment

### Step 5: Setup Domain & SSL

1. Point domain to your hosting provider's nameservers
2. Enable SSL/HTTPS (usually automatic)
3. Update FRONTEND_URL to https://yourdomain.com
4. Update API endpoints in frontend to use https

### Step 6: Test Production Deployment

1. Test user registration flow
2. Test login/logout
3. Test project upload
4. Test password reset (check email)
5. Test admin functionality
6. Check error handling (test 404, 500)
7. Verify rate limiting works
8. Test on mobile devices

---

## Post-Deployment

### Monitoring
- [ ] Set up error tracking (Sentry.io free tier)
- [ ] Monitor API response times
- [ ] Check database performance
- [ ] Monitor disk usage for uploads

### Backups
- [ ] Configure MongoDB Atlas automated backups
- [ ] Backup uploaded files regularly
- [ ] Test restore procedures

### Maintenance
- [ ] Keep dependencies updated (monthly)
- [ ] Monitor security advisories
- [ ] Review access logs
- [ ] Update admin team on usage stats

### SSL Certificate
- Most platforms auto-renew (Railway, Render)
- If self-hosted, set up automatic renewal (Let's Encrypt)

---

## Environment Variables for Production

```env
# Server
PORT=5000
NODE_ENV=production

# Database (MongoDB Atlas)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/iuo-fyp-hub?retryWrites=true&w=majority

# JWT
JWT_SECRET=<generate-with: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))">
JWT_EXPIRE=7d

# Admin
ADMIN_EMAIL=change-this@yourdomain.com
ADMIN_PASSWORD=<strong-random-password>

# File Upload
MAX_FILE_SIZE=52428800
UPLOAD_DIR=/uploads

# CORS - IMPORTANT: Change from localhost
FRONTEND_URL=https://yourdomain.com

# Email
GMAIL_EMAIL=your-email@gmail.com
GMAIL_APP_PASSWORD=your-16-character-app-password
```

---

## Security Best Practices

### Before Launch
1. **Change default admin credentials** - Very important!
2. **Use strong JWT_SECRET** - At least 32 random characters
3. **Enable HTTPS only** - No HTTP in production
4. **Restrict CORS** - Only allow your domain
5. **Keep dependencies updated** - `npm audit fix`

### Rate Limiting
The following are already configured:
- Auth endpoints: 5 attempts per 15 minutes
- Password reset: 3 attempts per hour
- General API: 100 requests per 15 minutes per IP

### Helmet.js Security Headers
Already enabled - provides:
- Content Security Policy
- X-Frame-Options
- X-XSS-Protection
- Strict-Transport-Security

---

## Troubleshooting

### "Cannot find module 'dotenv'"
```bash
npm install
```

### "Connection refused" (MongoDB)
- Verify MONGODB_URI in .env
- Check MongoDB Atlas network whitelist
- Ensure database user password is correct

### "CORS error"
- Update FRONTEND_URL to match your domain
- Ensure frontend is on same domain or whitelisted

### "File upload not working"
- Check MAX_FILE_SIZE setting
- Verify /uploads directory exists and is writable
- Check disk space

### "Emails not sending"
- Verify Gmail credentials
- Check 2-Step Verification is enabled
- Ensure App Password (not regular password) is used
- Check internet connection to Gmail SMTP

---

## Support Resources

- [Railway Documentation](https://docs.railway.app)
- [MongoDB Atlas Guide](https://docs.mongodb.com/atlas)
- [Express.js Best Practices](https://expressjs.com/en/advanced/best-practice-performance.html)
- [React Production Build](https://vitejs.dev/guide/build.html)

---

## Next Steps After Launch

1. Monitor user feedback and error logs
2. Plan feature updates based on usage
3. Optimize performance based on analytics
4. Expand to additional universities if successful
5. Consider mobile app development
