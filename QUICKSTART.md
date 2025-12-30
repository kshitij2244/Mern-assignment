# 🚀 Quick Start Guide

## Prerequisites
- Node.js v14+
- MongoDB Atlas Account
- Redis (local or Redis Cloud)
- Git

## Step 1: Clone & Setup Backend

```bash
cd backend
npm install
```

Create `.env` file in backend folder:
```
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster.mongodb.net/movie_app
JWT_SECRET=your_super_secret_key_change_in_production
PORT=5000
NODE_ENV=development
REDIS_URL=redis://127.0.0.1:6379
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123
FRONTEND_URL=http://localhost:3000
```

Start backend:
```bash
npm run dev
```

## Step 2: Setup Frontend

```bash
cd frontend
npm install
```

Create `.env` file in frontend folder:
```
REACT_APP_API_URL=http://localhost:5000/api
```

Start frontend (in another terminal):
```bash
npm start
```

## Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api

## Test Credentials

### Admin Login
- Email: admin@example.com
- Password: admin123

### Create Regular User
- Use the Register page to create a new user account

## Features to Test

### 👤 User Features
1. View all movies on home page
2. Search movies using search page
3. Sort movies by rating, title, date, duration
4. View movie details

### 🛠️ Admin Features (After logging in with admin account)
1. Click "Add Movie" to add new movies
2. Click "Manage Movies" to view, edit, or delete movies
3. Only admins can access these features

## Troubleshooting

### Backend won't start
- Check MongoDB connection string
- Ensure Redis is running
- Check if port 5000 is available

### Frontend won't start
- Clear node_modules and package-lock.json
- Run `npm install` again
- Check if port 3000 is available

### Can't login
- Verify .env files are created correctly
- Check if backend server is running
- Try creating a new user account first

## Next Steps

1. Customize the application
2. Deploy to production
3. Add more features like ratings, reviews, etc.
4. Implement caching with Redis

---

For more details, check the main README.md file.
