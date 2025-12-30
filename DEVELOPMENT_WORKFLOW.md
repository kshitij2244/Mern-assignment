# 🔄 Development Workflow Guide

## Daily Development Setup

### Morning Startup (First time each day)

```bash
# Terminal 1: Start Backend
cd backend
npm run dev

# Expected output:
# ✓ MongoDB connected successfully
# ✓ Default admin user created successfully
# ✓ Server running on port 5000
```

```bash
# Terminal 2: Start Frontend
cd frontend
npm start

# Expected output:
# ✓ Compiled successfully!
# ✓ Frontend running on http://localhost:3000
```

Browser automatically opens to http://localhost:3000

## During Development

### Making Changes to Backend

**Process:**
1. Edit file in `backend/src/`
2. `nodemon` automatically restarts server
3. See changes reflected immediately
4. Test with Postman or browser

**Example: Add new endpoint**
```javascript
// In backend/src/routes/movieRoutes.js
router.get('/trending', getTrendingMovies);

// In backend/src/controllers/movieController.js
const getTrendingMovies = async (req, res) => {
  // Your code here
};
```

### Making Changes to Frontend

**Process:**
1. Edit file in `frontend/src/`
2. Browser hot-reloads automatically
3. See changes in real-time
4. Check browser console for errors

**Example: Update component**
```javascript
// In frontend/src/pages/HomePage.js
import { useState, useEffect } from 'react';
// Make your changes
// Browser auto-reloads
```

## Testing Your Changes

### Backend Testing

**Test API endpoints with curl:**
```bash
# Get all movies
curl http://localhost:5000/api/movies

# Search movies
curl "http://localhost:5000/api/movies/search?query=godfather"

# Get single movie
curl http://localhost:5000/api/movies/<movie_id>

# Login (POST)
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"admin123"}'
```

### Frontend Testing

**Test in browser:**
1. Open http://localhost:3000
2. Navigate to different pages
3. Try features
4. Check browser console (F12)
5. Check Network tab for API calls

### Manual Testing Checklist

```
User Features:
  [ ] Can view all movies
  [ ] Can search movies
  [ ] Can sort movies
  [ ] Can register account
  [ ] Can login
  
Admin Features:
  [ ] Can add movie
  [ ] Can edit movie
  [ ] Can delete movie
  [ ] Can view all movies in table
  
Navigation:
  [ ] Navbar works
  [ ] Links navigate correctly
  [ ] Pagination works
  [ ] Forms validate
  
Responsive:
  [ ] Works on mobile
  [ ] Works on tablet
  [ ] Works on desktop
```

## Git Workflow

### Daily Commits

```bash
# Check what changed
git status

# Stage changes
git add .

# Commit with descriptive message
git commit -m "Add trending movies endpoint"

# Push to GitHub
git push origin main
```

### Good Commit Messages

```
✅ Good:
- "Add search functionality to movies"
- "Fix password hashing in auth"
- "Update movie card styling"

❌ Bad:
- "update"
- "fix"
- "changes"
```

### Commit Frequently

Commit after each feature/fix:
```bash
# Feature 1
git add .
git commit -m "Feature: Add pagination"

# Feature 2
git add .
git commit -m "Feature: Add sorting"

# Bug fix
git add .
git commit -m "Fix: Search not working with special characters"
```

## Common Development Tasks

### Adding a New Page

1. **Create component**
   ```javascript
   // frontend/src/pages/NewPage.js
   import React from 'react';
   
   export const NewPage = () => {
     return <div>New Page</div>;
   };
   ```

2. **Add route**
   ```javascript
   // In frontend/src/App.js
   import { NewPage } from './pages/NewPage';
   
   <Route path="/newpage" element={<NewPage />} />
   ```

3. **Add navigation**
   ```javascript
   // In Navbar.js
   <Button onClick={() => navigate('/newpage')}>New Page</Button>
   ```

### Adding a New API Endpoint

1. **Create controller function**
   ```javascript
   // backend/src/controllers/movieController.js
   const newEndpoint = async (req, res, next) => {
     try {
       // Your logic
       res.json({ data: result });
     } catch (error) {
       next(error);
     }
   };
   ```

2. **Add route**
   ```javascript
   // backend/src/routes/movieRoutes.js
   router.get('/newroute', newEndpoint);
   ```

3. **Call from frontend**
   ```javascript
   // frontend/src/services/api.js
   export const movieAPI = {
     newEndpoint: () => api.get('/movies/newroute'),
   };
   ```

### Adding a New Model

1. **Create model file**
   ```javascript
   // backend/src/models/NewModel.js
   const schema = new mongoose.Schema({
     // Your fields
   });
   module.exports = mongoose.model('NewModel', schema);
   ```

2. **Add CRUD operations**
   ```javascript
   // backend/src/controllers/
   const get = async (req, res) => { ... };
   const create = async (req, res) => { ... };
   const update = async (req, res) => { ... };
   const delete = async (req, res) => { ... };
   ```

3. **Create routes**
   ```javascript
   // backend/src/routes/
   router.get('/', get);
   router.post('/', create);
   router.put('/:id', update);
   router.delete('/:id', delete);
   ```

## Debugging Tips

### Backend Debugging

**Add console logs:**
```javascript
console.log('User:', req.user);
console.log('Data received:', req.body);
console.log('Query:', req.query);
```

**Check server logs:**
```bash
# Watch logs in real-time
tail -f backend/logs.txt

# Or just look at terminal output
```

**Test in isolation:**
```bash
# Test a single endpoint
curl -X GET http://localhost:5000/api/movies/1
```

### Frontend Debugging

**Use browser DevTools:**
1. Press F12 to open DevTools
2. Console tab - Check for errors
3. Network tab - Check API calls
4. Application tab - Check localStorage/cookies

**Add React debugging:**
```javascript
console.log('Props:', props);
console.log('State:', state);
console.log('Result:', response.data);
```

**Check component rendering:**
```javascript
useEffect(() => {
  console.log('Component mounted');
  return () => console.log('Component unmounted');
}, []);
```

## Performance Tips

### Backend Optimization

1. **Check database queries**
   ```javascript
   // Bad: Retrieves all fields
   const users = await User.find();
   
   // Good: Only needed fields
   const users = await User.find().select('email name role');
   ```

2. **Use lean() for reads**
   ```javascript
   // Good for read-only
   const movies = await Movie.find().lean();
   ```

3. **Add indexes**
   ```javascript
   // In model
   schema.index({ email: 1 });
   schema.index({ title: 'text' });
   ```

### Frontend Optimization

1. **Lazy load components**
   ```javascript
   const HomePage = lazy(() => import('./pages/HomePage'));
   
   <Suspense fallback={<Loader />}>
     <HomePage />
   </Suspense>
   ```

2. **Memoize components**
   ```javascript
   export const MovieCard = memo(({ movie }) => {
     return <div>{movie.title}</div>;
   });
   ```

3. **Optimize images**
   ```javascript
   // Compress before upload
   // Use next-gen formats
   // Lazy load images
   ```

## Code Review Checklist

Before committing:

- [ ] Code runs without errors
- [ ] No console warnings
- [ ] All tests pass
- [ ] Comments added for complex logic
- [ ] Variable names are descriptive
- [ ] Code follows project style
- [ ] No console.log left (remove them)
- [ ] Security reviewed
- [ ] Error handling added
- [ ] Performance considered

## Version Control Best Practices

```bash
# Commit often (multiple times per day)
git add .
git commit -m "specific change"

# Use meaningful messages
# Follow convention: Type: Description
# Examples:
# - "Feat: Add search functionality"
# - "Fix: Resolve login issue"
# - "Refactor: Improve code structure"
# - "Docs: Update README"

# Keep commits small and focused
# One feature per commit when possible

# Push frequently
git push origin main
```

## Collaboration Tips

### When Working with Team

1. **Pull latest before starting**
   ```bash
   git pull origin main
   ```

2. **Create feature branch**
   ```bash
   git checkout -b feature/your-feature
   ```

3. **Make changes**
   ```bash
   # Make your changes
   # Test thoroughly
   ```

4. **Commit and push**
   ```bash
   git add .
   git commit -m "Feature: description"
   git push origin feature/your-feature
   ```

5. **Create Pull Request**
   - On GitHub
   - Describe changes
   - Request review
   - Address feedback
   - Merge when approved

## Weekly Tasks

### Monday
- [ ] Pull latest code
- [ ] Review new features
- [ ] Check for bugs
- [ ] Plan week's tasks

### Wednesday
- [ ] Test current features
- [ ] Review code quality
- [ ] Check performance
- [ ] Update documentation

### Friday
- [ ] Clean up code
- [ ] Remove debug logs
- [ ] Final testing
- [ ] Commit and push

## Code Standards

### Backend
```javascript
// ✓ Good
const getUserById = async (userId) => {
  const user = await User.findById(userId);
  if (!user) throw new Error('User not found');
  return user;
};

// ✗ Bad
const get = async (u) => {
  let user = await User.findById(u);
  if (user == null) return null;
  return user;
};
```

### Frontend
```javascript
// ✓ Good
const handleSearchSubmit = (e) => {
  e.preventDefault();
  if (searchQuery.trim()) {
    performSearch(searchQuery);
  }
};

// ✗ Bad
const handle = (e) => {
  e.preventDefault();
  search(q);
};
```

## Productivity Tips

1. **Keep terminal visible** - See errors immediately
2. **Use keyboard shortcuts** - Speed up workflow
3. **Test frequently** - Catch bugs early
4. **Keep code organized** - Easy to find things
5. **Comment code** - Remember why you did it
6. **Use version control** - Track changes
7. **Break tasks into small parts** - Less overwhelming
8. **Take breaks** - Prevent fatigue

## End of Day Checklist

Before closing terminal:

- [ ] All code committed
- [ ] No errors in console
- [ ] Tests pass
- [ ] Documentation updated
- [ ] TODO comments removed
- [ ] Code reviewed
- [ ] Next task planned

---

Happy developing! 🚀
