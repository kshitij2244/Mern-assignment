const express = require('express');
const router = express.Router();
const {
  getAllMovies,
  searchMovies,
  getSortedMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie,
} = require('../controllers/movieController');
const { authMiddleware, protectedAdminRoute } = require('../middleware/auth');

// Public routes
router.get('/', getAllMovies);
router.get('/search', searchMovies);
router.get('/sorted', getSortedMovies);
router.get('/:id', getMovieById);

// Admin routes
router.post('/', protectedAdminRoute, createMovie);
router.put('/:id', protectedAdminRoute, updateMovie);
router.delete('/:id', protectedAdminRoute, deleteMovie);

module.exports = router;
