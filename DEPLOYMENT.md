# 🌍 Deployment Guide

## Frontend Deployment (Vercel)

### Prerequisites
- GitHub account with code pushed
- Vercel account

### Steps

1. **Connect GitHub to Vercel**
   - Go to vercel.com
   - Click "Import Project"
   - Select your GitHub repository

2. **Configure Environment Variables**
   - In Vercel dashboard, go to Settings → Environment Variables
   - Add `REACT_APP_API_URL` with your backend API URL

3. **Deploy**
   - Click "Deploy"
   - Vercel will automatically build and deploy

### Environment Variables (Vercel)
```
REACT_APP_API_URL=https://your-backend.railway.app/api
```

---

## Backend Deployment (Railway)

### Prerequisites
- GitHub account with code pushed
- Railway account

### Steps

1. **Create New Project on Railway**
   - Go to railway.app
   - Click "Create New Project"
   - Select "Deploy from GitHub repo"

2. **Configure Environment Variables**
   - Click on your project
   - Go to Variables
   - Add all variables from .env.example:

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/movie_app
JWT_SECRET=your_secret_key
PORT=5000
NODE_ENV=production
REDIS_URL=your_redis_url
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123
FRONTEND_URL=https://your-frontend.vercel.app
```

3. **Configure Build & Start Commands**
   - Build Command: `npm install && cd backend && npm install`
   - Start Command: `cd backend && npm start`

4. **Deploy**
   - Railway will automatically deploy when you push to main

---

## Database Setup (MongoDB Atlas)

### Steps

1. **Create MongoDB Atlas Account**
   - Go to mongodb.com/cloud/atlas
   - Sign up for free

2. **Create Cluster**
   - Click "Create Deployment"
   - Choose M0 (Free tier)
   - Select your region

3. **Create Database User**
   - Go to "Database Access"
   - Click "Add New Database User"
   - Save username and password

4. **Whitelist IP**
   - Go to "Network Access"
   - Click "Add IP Address"
   - Select "Allow access from anywhere" (or specific IPs)

5. **Get Connection String**
   - Click "Connect"
   - Select "Connect your application"
   - Copy connection string
   - Replace `<username>`, `<password>`, and `<dbname>`

---

## Redis Setup (Redis Cloud)

### Steps

1. **Create Redis Cloud Account**
   - Go to redis.com/cloud
   - Sign up for free

2. **Create Database**
   - Click "Create New Database"
   - Choose Free tier
   - Select region

3. **Get Connection String**
   - Go to Database Details
   - Copy Public Endpoint
   - Format: `redis://<password>@<host>:<port>`

---

## Post-Deployment Checklist

- [ ] Frontend loads without errors
- [ ] Backend API responds to health check
- [ ] Can register new user
- [ ] Can login with credentials
- [ ] Can view movies
- [ ] Can search movies
- [ ] Admin can add movies
- [ ] Admin can edit movies
- [ ] Admin can delete movies
- [ ] All environment variables are set

---

## Environment Variables Summary

### Backend (Railway)
```
MONGODB_URI=
JWT_SECRET=
PORT=5000
NODE_ENV=production
REDIS_URL=
ADMIN_EMAIL=
ADMIN_PASSWORD=
FRONTEND_URL=
```

### Frontend (Vercel)
```
REACT_APP_API_URL=
```

---

## Custom Domain (Optional)

### Vercel
1. Go to Project Settings
2. Click "Domains"
3. Add your custom domain
4. Follow DNS setup instructions

### Railway
1. Go to Project Settings
2. Click "Domains"
3. Add your custom domain
4. Update DNS records

---

## Monitoring & Troubleshooting

### View Logs
- **Railway**: Click on your project → Logs
- **Vercel**: Analytics tab shows deployment logs

### Common Issues

**Backend connection timeout**
- Check database credentials
- Verify IP whitelist in MongoDB Atlas
- Check Redis connection

**Frontend API errors**
- Verify CORS settings in backend
- Check environment variables
- Test API directly with curl/Postman

**Build failures**
- Check Node.js version compatibility
- Verify all dependencies in package.json
- Check for environment variable requirements

---

## Performance Optimization

1. **Enable CORS caching**
2. **Use CDN for static assets**
3. **Implement database indexing**
4. **Use Redis for caching**
5. **Enable gzip compression**

---

For more help, check the main README.md or contact support.
