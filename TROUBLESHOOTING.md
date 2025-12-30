# 🔧 Troubleshooting Guide

## Backend Issues

### MongoDB Connection Issues

**Problem**: "Cannot connect to MongoDB"

**Solutions**:
1. Check connection string in `.env`
2. Verify MongoDB Atlas cluster is running
3. Whitelist your IP address in MongoDB Atlas
4. Ensure database name is correct
5. Check username and password are URL-encoded if they contain special characters

```bash
# Example: If password has @ symbol, encode it as %40
mongodb+srv://user:pass%40123@cluster.mongodb.net/movie_app
```

### Redis Connection Issues

**Problem**: "Redis connection failed"

**Solutions**:
1. Ensure Redis server is running locally: `redis-server`
2. Or use Redis Cloud URL in `REDIS_URL`
3. Check Redis port (default: 6379)
4. Verify firewall isn't blocking connection

### Port 5000 Already in Use

**Problem**: "Port 5000 is already in use"

**Solutions**:
```bash
# Find process using port 5000
lsof -i :5000

# Kill process (macOS/Linux)
kill -9 <PID>

# On Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or change PORT in .env file
PORT=5001
```

### Dependency Installation Issues

**Problem**: "npm install fails"

**Solutions**:
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules
rm -rf node_modules
rm package-lock.json

# Reinstall
npm install

# Use npm ci instead
npm ci
```

### JWT Secret Issues

**Problem**: "Invalid token" errors

**Solutions**:
1. Ensure `JWT_SECRET` is set in `.env`
2. Use a strong, unique secret in production
3. Don't use same secret across environments
4. Generate secure secret:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

---

## Frontend Issues

### Port 3000 Already in Use

**Problem**: "Port 3000 is already in use"

**Solutions**:
```bash
# Use different port
PORT=3001 npm start

# Or kill process using port 3000
lsof -i :3000
kill -9 <PID>
```

### API Connection Issues

**Problem**: "Cannot reach API" or "CORS errors"

**Solutions**:
1. Verify `REACT_APP_API_URL` in `.env`
2. Ensure backend server is running
3. Check CORS settings in backend server.js
4. Verify API URL matches backend URL
5. Test API directly with curl:
   ```bash
   curl http://localhost:5000/api/health
   ```

### Module Not Found Errors

**Problem**: "Module 'package-name' not found"

**Solutions**:
```bash
# Reinstall dependencies
rm -rf node_modules
npm install

# Install specific package
npm install package-name

# Check package.json is correct
```

### Build Fails

**Problem**: "npm run build fails"

**Solutions**:
1. Check for TypeScript errors
2. Verify all imports are correct
3. Check for console errors
4. Try build with verbose output:
   ```bash
   npm run build -- --verbose
   ```

---

## Authentication Issues

### Cannot Login

**Problem**: "Login fails with 'Invalid email or password'"

**Solutions**:
1. Verify email exists in database
2. Check password is correct (case-sensitive)
3. Verify user role isn't 'disabled'
4. Check JWT secret hasn't changed
5. Clear browser cookies and localStorage
6. Try registering new account first

### Token Expiration

**Problem**: "Session expires too quickly"

**Solutions**:
1. Increase token expiration in `authController.js`:
   ```javascript
   expiresIn: '7d' // Change to desired duration
   ```
2. Implement refresh token mechanism
3. Check system time is correct

### Cannot Access Admin Features

**Problem**: "Admin pages show 'Access denied'"

**Solutions**:
1. Verify user has 'admin' role in database
2. Check login credentials are admin account
3. Clear localStorage and re-login
4. Verify JWT token contains correct role
5. Check protected routes have correct role check

---

## Database Issues

### Movies Not Appearing

**Problem**: "Home page shows no movies"

**Solutions**:
1. Check if movies are in database:
   ```bash
   # In MongoDB Atlas, run:
   db.movies.find()
   ```
2. Verify Redis/Bull queue completed successfully
3. Check `isDeleted` field isn't true for all movies
4. Restart backend to trigger seed again
5. Manually insert test movie via Add Movie form

### Search Not Working

**Problem**: "Search returns no results"

**Solutions**:
1. Verify text index exists on movies collection:
   ```bash
   db.movies.getIndexes()
   ```
2. Check search query isn't empty
3. Try searching with exact movie title
4. Verify description field is populated
5. Check MongoDB text search syntax

### Duplicate Key Error

**Problem**: "Cannot insert, duplicate key"

**Solutions**:
1. Check if movie already exists by IMDb ID
2. Reset collection (delete all and reseed)
3. Remove unique constraint if not needed:
   ```javascript
   // In Movie.js model
   imdbId: {
     type: String,
     unique: false // Change this
   }
   ```

---

## API Endpoint Issues

### 404 Errors

**Problem**: "API route returns 404"

**Solutions**:
1. Verify exact URL and method
2. Check route definitions in routes files
3. Ensure middleware is in correct order
4. Test with Postman or curl:
   ```bash
   curl -X GET http://localhost:5000/api/movies
   ```

### 401 Unauthorized

**Problem**: "Getting 401 on protected routes"

**Solutions**:
1. Verify JWT token is included in Authorization header
2. Check token hasn't expired
3. Verify JWT_SECRET matches
4. Test without auth first to rule out middleware
5. Check token format: `Authorization: Bearer <token>`

### 403 Forbidden

**Problem**: "Getting 403 - Access Denied"

**Solutions**:
1. Verify user role is 'admin'
2. Check admin middleware is correct
3. Ensure token payload includes role
4. Test with admin credentials

### Validation Errors

**Problem**: "422 Validation Error"

**Solutions**:
1. Check required fields are provided
2. Verify data types match schema
3. Check field constraints (min/max length)
4. Review error message for specific issue
5. Test with Postman to debug payload

---

## Performance Issues

### Slow Queries

**Problem**: "API responses are slow"

**Solutions**:
1. Check database indexes exist
2. Use `.lean()` for read queries
3. Implement pagination
4. Add caching with Redis
5. Check database connection pool
6. Monitor MongoDB Atlas metrics

### Memory Leaks

**Problem**: "Backend crashes after running a while"

**Solutions**:
1. Check for unhandled promises
2. Verify database connections close properly
3. Check for memory in heap snapshots
4. Update Node.js dependencies
5. Implement connection pooling

---

## Deployment Issues

### Build Fails on Vercel

**Problem**: "Build fails during deployment"

**Solutions**:
1. Check build logs in Vercel dashboard
2. Verify environment variables are set
3. Ensure Node.js version is compatible
4. Check package.json build script
5. Try building locally first

### Backend Won't Start on Railway

**Problem**: "Application crashes on Railway"

**Solutions**:
1. Check deployment logs
2. Verify environment variables
3. Check database connection
4. Ensure PORT is defined
5. Test locally first

### CORS Errors in Production

**Problem**: "CORS error after deployment"

**Solutions**:
1. Update FRONTEND_URL in backend .env
2. Update REACT_APP_API_URL in frontend .env
3. Verify CORS configuration uses correct domain
4. Test preflight requests

---

## Common Error Messages

### "Cannot GET /"
- Ensure Express server is started
- Check routes are defined
- Verify middleware order

### "Unexpected token < in JSON at position 0"
- API returning HTML instead of JSON
- Check API endpoint is correct
- Verify backend is running

### "Uncaught SyntaxError: Unexpected token"
- Browser console errors
- Clear browser cache
- Rebuild React app

### "Failed to fetch"
- Backend not running
- Incorrect API URL
- CORS issue
- Network connectivity

---

## Debugging Tips

### 1. Check Server Logs
```bash
# Watch backend logs
tail -f backend/logs.txt

# Check MongoDB logs
# In MongoDB Atlas cloud console
```

### 2. Test API Endpoints
```bash
# Using curl
curl -X GET http://localhost:5000/api/movies

# Using Postman
# Download from postman.com

# Using Thunder Client (VS Code)
# Install extension
```

### 3. Browser Developer Tools
- Open DevTools (F12)
- Check Console tab for errors
- Check Network tab for API calls
- Check Application tab for localStorage

### 4. Database Inspection
```bash
# Connect to MongoDB Atlas
mongo "<connection-string>"

# List databases
show dbs

# Use movie_app database
use movie_app

# Check collections
show collections

# Query movies
db.movies.find()

# Check users
db.users.find()
```

### 5. Enable Debug Mode
```javascript
// In server.js
if (process.env.NODE_ENV === 'development') {
  app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`);
    next();
  });
}
```

---

## Getting Help

1. **Check documentation**
   - README.md
   - QUICKSTART.md
   - DEPLOYMENT.md

2. **Search GitHub Issues**
   - Look for similar problems
   - Check solutions

3. **Check Stack Overflow**
   - Search error message
   - Check MERN tag

4. **Check Official Docs**
   - MongoDB documentation
   - Express documentation
   - React documentation
   - Material-UI documentation

5. **Contact Support**
   - Create GitHub issue
   - Check discussion forums

---

**Last Updated**: December 2024
