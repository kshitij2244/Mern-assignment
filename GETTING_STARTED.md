# 🎯 Getting Started - Step by Step

This guide will walk you through setting up and running the MERN Movie Application for the first time.

## ⏱️ Expected Time: 30-45 minutes

## Phase 1: Environment Setup (5-10 minutes)

### Step 1: Install Node.js
1. Download from nodejs.org
2. Install the LTS version
3. Verify installation:
   ```bash
   node --version
   npm --version
   ```

### Step 2: Install Redis (Optional but Recommended)
- **Windows**: Download from Microsoft Store or chocolatey
- **macOS**: `brew install redis`
- **Linux**: `sudo apt-get install redis-server`

Test Redis:
```bash
redis-cli ping
# Should return: PONG
```

### Step 3: Create MongoDB Atlas Account
1. Go to mongodb.com/cloud/atlas
2. Sign up for free
3. Create a new project
4. Create an M0 (Free) cluster
5. Create database user
6. Whitelist your IP
7. Get connection string

## Phase 2: Backend Setup (10-15 minutes)

### Step 1: Navigate to Backend
```bash
cd backend
```

### Step 2: Install Dependencies
```bash
npm install
```

This will take 2-3 minutes. You should see:
- ✓ `express`
- ✓ `mongoose`
- ✓ `bcryptjs`
- ✓ `jsonwebtoken`
- ✓ `bull`
- ✓ `redis`
- ✓ `cors`

### Step 3: Create .env File
```bash
# Copy the example
cp .env.example .env

# Edit .env with your editor
# Add your MongoDB connection string
# Replace: mongodb+srv://USERNAME:PASSWORD@cluster.mongodb.net/movie_app
```

**Your .env should look like:**
```
MONGODB_URI=mongodb+srv://your_user:your_pass@cluster.mongodb.net/movie_app
JWT_SECRET=a_very_long_random_secret_key_here
PORT=5000
NODE_ENV=development
REDIS_URL=redis://127.0.0.1:6379
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123
FRONTEND_URL=http://localhost:3000
```

### Step 4: Test Backend
```bash
npm run dev
```

You should see:
```
✓ MongoDB connected successfully
✓ Default admin user created successfully
✓ Starting to seed movies...
✓ Server running on port 5000
```

Visit http://localhost:5000/api/health

Expected response:
```json
{
  "status": "Backend server is running"
}
```

**Keep this terminal open for development**

## Phase 3: Frontend Setup (10-15 minutes)

### Step 1: Open New Terminal & Navigate to Frontend
```bash
# In a new terminal window
cd frontend
```

### Step 2: Install Dependencies
```bash
npm install
```

This will take 3-4 minutes. Wait for completion.

### Step 3: Create .env File
```bash
cp .env.example .env
```

**Your .env should be:**
```
REACT_APP_API_URL=http://localhost:5000/api
```

### Step 4: Start Frontend
```bash
npm start
```

You should see:
```
✓ Webpack compiled successfully
✓ To create a production build, use: npm run build
✓ Compiled successfully!
✓ On Your Network: http://YOUR_IP:3000
```

A browser window should open at `http://localhost:3000`

## Phase 4: Testing the Application (10 minutes)

### Test 1: View Movies (Public Feature)
1. Home page should load
2. You should see 6 sample movies
3. Test pagination
4. Test sorting by rating, title, etc.

### Test 2: Search Movies (Public Feature)
1. Click "Search" in navbar
2. Type "Godfather"
3. Should find the movie
4. Click "View Details"

### Test 3: User Registration
1. Click "Register" in navbar
2. Fill in details:
   - First Name: Test
   - Last Name: User
   - Email: testuser@example.com
   - Password: password123
   - Confirm Password: password123
3. Click "Register"
4. Should redirect to home page

### Test 4: User Login
1. Click "Logout" (or go to login page)
2. Try admin login:
   - Email: admin@example.com
   - Password: admin123
3. Should successfully login
4. Navbar should show admin name
5. Should see "Add Movie" and "Manage Movies" options

### Test 5: Admin - Add Movie
1. Click "Add Movie" in navbar
2. Fill in:
   - Title: "My Test Movie"
   - Description: "A great movie"
   - Rating: 8.5
   - Duration: 120
   - Director: Test Director
   - Genre: Drama, Action
3. Click "Add Movie"
4. Should see success message
5. Movie should appear in home page

### Test 6: Admin - Manage Movies
1. Click "Manage Movies" in navbar
2. You should see all movies in table
3. Click edit on any movie
4. Modify a field
5. Click "Save Changes"
6. Should see success message

### Test 7: Admin - Delete Movie
1. In Manage Movies page
2. Click delete button on any movie
3. Confirm deletion
4. Movie should disappear

## Troubleshooting During Setup

### Backend Won't Start
```bash
# Issue: Port 5000 already in use
# Solution: Change PORT in .env to 5001

# Issue: MongoDB connection failed
# Solution: Check connection string in .env
# Make sure IP is whitelisted in MongoDB Atlas

# Issue: Redis connection failed
# Solution: Make sure Redis is running
# Test: redis-cli ping
```

### Frontend Won't Start
```bash
# Issue: Port 3000 already in use
# Solution: Use different port: PORT=3001 npm start

# Issue: Can't connect to API
# Solution: Check REACT_APP_API_URL in .env
# Make sure backend is running

# Issue: Module not found
# Solution: 
npm cache clean --force
rm -rf node_modules
npm install
```

### Can't Login
```bash
# Issue: "Invalid email or password"
# Solution: Check if admin user was created
# In MongoDB Atlas, check users collection

# Issue: Token errors
# Solution: Check JWT_SECRET is set in .env
```

## What's Working Now

✅ **User Features**
- Browse all movies with pagination
- Search movies by name or description
- Sort movies by title, rating, date, duration
- View movie details
- Create user account
- Login/Logout

✅ **Admin Features**
- All user features
- Add new movies
- Edit existing movies
- Delete movies
- Manage all movies

✅ **Security**
- JWT authentication
- Password hashing
- Role-based access control
- Protected routes

## Next Steps

### Local Development
1. Continue adding features
2. Test with more data
3. Customize styling
4. Add more movie details

### Before Deployment
1. Test thoroughly
2. Create production build: `npm run build`
3. Set up MongoDB Atlas
4. Set up Redis Cloud
5. Prepare deployment platforms

### Deployment
1. Deploy backend to Railway/Heroku
2. Deploy frontend to Vercel/Netlify
3. Update environment variables
4. Test in production

## File Structure Recap

```
backend/
├── src/
│   ├── controllers/ - API logic
│   ├── models/      - Database schemas
│   ├── routes/      - API endpoints
│   ├── middleware/  - Auth & error handling
│   └── server.js    - Main server file
├── package.json
└── .env

frontend/
├── src/
│   ├── pages/       - App pages
│   ├── components/  - Reusable components
│   ├── context/     - Auth state management
│   ├── services/    - API calls
│   └── App.js       - Main app component
├── package.json
└── .env
```

## Quick Command Reference

```bash
# Backend
npm run dev          # Start development server
npm start            # Start production server
npm test             # Run tests

# Frontend
npm start            # Start development server
npm run build        # Create production build
npm run eject        # Eject from create-react-app

# General
git status           # Check git status
git add .            # Stage all changes
git commit -m "msg"  # Commit changes
git push             # Push to GitHub
```

## Success Checklist

- [ ] Node.js installed
- [ ] Backend starts without errors
- [ ] Frontend starts and opens in browser
- [ ] Can view movies on home page
- [ ] Can search movies
- [ ] Can register new user
- [ ] Can login with admin account
- [ ] Can add new movie as admin
- [ ] Can edit movie as admin
- [ ] Can delete movie as admin
- [ ] All pages load correctly
- [ ] No console errors

## You're All Set! 🎉

Your MERN Movie Application is now running locally!

**Frontend**: http://localhost:3000
**Backend API**: http://localhost:5000/api

Start exploring the app and when ready to deploy, check DEPLOYMENT.md

---

**Questions?** Check TROUBLESHOOTING.md or README.md for more details.
