# 🎬 MERN Stack Movie Application with Role-Based Access Control

A full-stack movie web application built using the MERN stack (MongoDB, Express.js, React.js, Node.js) with JWT-based authentication and role-based access control.

## ✨ Features

### 👤 User Features
- **View Movies**: Browse all movies from IMDb's Top 250 with pagination
- **Search**: Search movies by name or description using MongoDB text indexing
- **Sort**: Sort movies by name, rating, release date, or duration
- **Responsive UI**: Built with Material-UI for optimal user experience on all devices

### 🛠️ Admin Features
- **Add Movies**: Create new movie entries with detailed information
- **Edit Movies**: Modify existing movie details
- **Delete Movies**: Remove movies from the database (soft delete)
- **Admin Dashboard**: Dedicated interface to manage all movies

### 🔐 Authentication & Security
- **JWT-based Authentication**: Secure token-based login system
- **Role-Based Access Control (RBAC)**: Different access levels for users and admins
- **Password Hashing**: bcrypt for secure password storage
- **Protected Routes**: Frontend and backend route protection

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI library
- **Material-UI (MUI)** - Component library & styling
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client
- **Context API** - State management

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM (Object Document Mapper)
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Bull** - Distributed task queue
- **Redis** - In-memory data store

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB account (MongoDB Atlas)
- Redis server (local or cloud)
- Git

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone <your-repository-url>
cd mern-movie-app
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your configuration
# Add your MongoDB URI, JWT secret, etc.
```

**Backend .env Configuration:**
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/movie_app
JWT_SECRET=your_super_secret_jwt_key_here
PORT=5000
NODE_ENV=development
REDIS_URL=redis://127.0.0.1:6379
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123
FRONTEND_URL=http://localhost:3000
```

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your API configuration
```

**Frontend .env Configuration:**
```
REACT_APP_API_URL=http://localhost:5000/api
```

## 🎯 Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

Backend will run on `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

Frontend will run on `http://localhost:3000`

### Production Build

**Frontend:**
```bash
cd frontend
npm run build
```

This creates an optimized production build in the `build` folder.

## 📚 API Documentation

### Authentication Endpoints

#### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe"
}

Response: {
  "message": "User registered successfully",
  "token": "jwt_token_here",
  "user": { ... }
}
```

#### Login User
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

Response: {
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": { ... }
}
```

#### Get Current User
```
GET /api/auth/me
Authorization: Bearer <token>

Response: {
  "user": { ... }
}
```

### Movie Endpoints

#### Get All Movies (Public)
```
GET /api/movies?page=1&limit=10
```

#### Search Movies (Public)
```
GET /api/movies/search?query=Godfather&page=1&limit=10
```

#### Get Sorted Movies (Public)
```
GET /api/movies/sorted?sortBy=rating&order=desc&page=1&limit=10
```

**Sort By Options:**
- `title` - Movie title
- `rating` - IMDb rating
- `releaseDate` - Release date
- `duration` - Duration in minutes

**Order Options:**
- `asc` - Ascending order
- `desc` - Descending order

#### Get Single Movie (Public)
```
GET /api/movies/:id
```

#### Create Movie (Admin Only)
```
POST /api/movies
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "title": "Movie Name",
  "description": "Movie description",
  "rating": 8.5,
  "releaseDate": "2024-01-15",
  "duration": 120,
  "posterUrl": "https://...",
  "genre": ["Action", "Drama"],
  "director": "Director Name",
  "cast": ["Actor 1", "Actor 2"]
}
```

#### Update Movie (Admin Only)
```
PUT /api/movies/:id
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "title": "Updated Title",
  "rating": 9.0,
  ...
}
```

#### Delete Movie (Admin Only)
```
DELETE /api/movies/:id
Authorization: Bearer <admin_token>
```

## 🗄️ Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  email: String (unique),
  password: String (hashed),
  firstName: String,
  lastName: String,
  role: "user" | "admin",
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Movies Collection
```javascript
{
  _id: ObjectId,
  title: String (indexed),
  description: String (indexed),
  rating: Number (0-10),
  releaseDate: Date,
  duration: Number,
  posterUrl: String,
  imdbId: String (unique, sparse),
  imdbUrl: String,
  genre: [String],
  director: String,
  cast: [String],
  isDeleted: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## 🔐 Demo Credentials

### Admin Account
- **Email:** admin@example.com
- **Password:** admin123

### Regular User Account
- **Email:** user@example.com
- **Password:** user123

## ⚙️ Performance Optimization

1. **Database Indexing**: Text indexes on title and description for fast search
2. **Pagination**: Implemented pagination to handle large datasets
3. **Distributed Queue**: Bull queue for batch movie insertion
4. **Lean Queries**: Using `.lean()` for read-only queries
5. **JWT Stateless Auth**: No session storage required
6. **Async/Await**: Non-blocking I/O operations

## 🌍 Deployment

### Frontend Deployment (Vercel/Netlify)

1. **Push code to GitHub**
2. **Connect repository to Vercel/Netlify**
3. **Set environment variables**
4. **Deploy**

### Backend Deployment (Railway/Heroku)

1. **Create account on Railway or Heroku**
2. **Connect GitHub repository**
3. **Set environment variables**
4. **Deploy**

### Database Deployment (MongoDB Atlas)

1. **Create MongoDB Atlas account**
2. **Create a cluster**
3. **Get connection string**
4. **Update backend .env**

## 📁 Project Structure

```
mern-movie-app/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── movieController.js
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   └── errorHandler.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   └── Movie.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   └── movieRoutes.js
│   │   ├── queues/
│   │   │   └── movieQueue.js
│   │   ├── utils/
│   │   │   └── seedMovies.js
│   │   └── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── MovieCard.js
│   │   │   └── ProtectedRoute.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── pages/
│   │   │   ├── HomePage.js
│   │   │   ├── SearchPage.js
│   │   │   ├── LoginPage.js
│   │   │   ├── RegisterPage.js
│   │   │   ├── AddMoviePage.js
│   │   │   └── ManageMoviesPage.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── public/
│   │   └── index.html
│   ├── package.json
│   └── .env.example
│
└── README.md
```

## 🐛 Troubleshooting

### MongoDB Connection Error
- Verify MongoDB Atlas connection string
- Check if your IP is whitelisted
- Ensure database name is correct

### Redis Connection Error
- Start Redis server: `redis-server`
- Or use Redis Cloud URL

### CORS Errors
- Check CORS configuration in backend
- Verify frontend URL in backend .env

### Port Already in Use
- Change PORT in backend .env
- Or kill process using the port

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📧 Contact

For questions or support, please open an issue on GitHub or contact the development team.

---

**Happy Coding! 🚀**
