const Movie = require('../models/Movie');

// Get all movies with pagination
const getAllMovies = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const movies = await Movie.find({ isDeleted: false })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await Movie.countDocuments({ isDeleted: false });

    res.json({
      data: movies,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

// Search movies
const searchMovies = async (req, res, next) => {
  try {
    const { query, page = 1, limit = 10 } = req.query;

    if (!query || query.trim() === '') {
      return res.status(400).json({ error: 'Search query is required' });
    }

    const skip = (page - 1) * limit;

    const movies = await Movie.find(
      { $text: { $search: query }, isDeleted: false },
      { score: { $meta: 'textScore' } }
    )
      .sort({ score: { $meta: 'textScore' } })
      .skip(skip)
      .limit(parseInt(limit))
      .lean();

    const total = await Movie.countDocuments({
      $text: { $search: query },
      isDeleted: false,
    });

    res.json({
      data: movies,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

// Sort movies
const getSortedMovies = async (req, res, next) => {
  try {
    const { sortBy = 'title', order = 'asc', page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    const validSortFields = ['title', 'rating', 'releaseDate', 'duration'];
    if (!validSortFields.includes(sortBy)) {
      return res
        .status(400)
        .json({ error: `Invalid sort field. Valid fields: ${validSortFields.join(', ')}` });
    }

    const sortOrder = order.toLowerCase() === 'desc' ? -1 : 1;
    const sortObj = { [sortBy]: sortOrder };

    const movies = await Movie.find({ isDeleted: false })
      .sort(sortObj)
      .skip(skip)
      .limit(parseInt(limit))
      .lean();

    const total = await Movie.countDocuments({ isDeleted: false });

    res.json({
      data: movies,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get single movie
const getMovieById = async (req, res, next) => {
  try {
    const movie = await Movie.findOne({ _id: req.params.id, isDeleted: false });

    if (!movie) {
      return res.status(404).json({ error: 'Movie not found' });
    }

    res.json({ data: movie });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ error: 'Invalid movie ID' });
    }
    next(error);
  }
};

// Create movie (Admin only)
const createMovie = async (req, res, next) => {
  try {
    const {
      title,
      description,
      rating,
      releaseDate,
      duration,
      posterUrl,
      imdbId,
      imdbUrl,
      genre,
      director,
      cast,
    } = req.body;

    // Validation
    if (!title) {
      return res.status(400).json({ error: 'Movie title is required' });
    }

    // Check for duplicate IMDb ID if provided
    if (imdbId) {
      const existingMovie = await Movie.findOne({ imdbId, isDeleted: false });
      if (existingMovie) {
        return res.status(400).json({ error: 'Movie with this IMDb ID already exists' });
      }
    }

    const movie = new Movie({
      title,
      description,
      rating: rating || 0,
      releaseDate,
      duration,
      posterUrl,
      imdbId,
      imdbUrl,
      genre: genre || [],
      director,
      cast: cast || [],
    });

    await movie.save();

    res.status(201).json({
      message: 'Movie created successfully',
      data: movie,
    });
  } catch (error) {
    next(error);
  }
};

// Update movie (Admin only)
const updateMovie = async (req, res, next) => {
  try {
    const {
      title,
      description,
      rating,
      releaseDate,
      duration,
      posterUrl,
      imdbUrl,
      genre,
      director,
      cast,
    } = req.body;

    let movie = await Movie.findOne({ _id: req.params.id, isDeleted: false });

    if (!movie) {
      return res.status(404).json({ error: 'Movie not found' });
    }

    // Update fields
    if (title) movie.title = title;
    if (description) movie.description = description;
    if (rating !== undefined) movie.rating = rating;
    if (releaseDate) movie.releaseDate = releaseDate;
    if (duration) movie.duration = duration;
    if (posterUrl) movie.posterUrl = posterUrl;
    if (imdbUrl) movie.imdbUrl = imdbUrl;
    if (genre) movie.genre = genre;
    if (director) movie.director = director;
    if (cast) movie.cast = cast;

    await movie.save();

    res.json({
      message: 'Movie updated successfully',
      data: movie,
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ error: 'Invalid movie ID' });
    }
    next(error);
  }
};

// Delete movie (Admin only)
const deleteMovie = async (req, res, next) => {
  try {
    const movie = await Movie.findOne({ _id: req.params.id, isDeleted: false });

    if (!movie) {
      return res.status(404).json({ error: 'Movie not found' });
    }

    // Soft delete
    movie.isDeleted = true;
    await movie.save();

    res.json({
      message: 'Movie deleted successfully',
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ error: 'Invalid movie ID' });
    }
    next(error);
  }
};

module.exports = {
  getAllMovies,
  searchMovies,
  getSortedMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie,
};
