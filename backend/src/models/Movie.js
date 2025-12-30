const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      index: true,
    },
    description: {
      type: String,
      index: true,
    },
    rating: {
      type: Number,
      min: 0,
      max: 10,
      default: 0,
    },
    releaseDate: {
      type: Date,
    },
    duration: {
      type: Number, // in minutes
    },
    posterUrl: {
      type: String,
    },
    imdbId: {
      type: String,
      unique: true,
      sparse: true,
    },
    imdbUrl: {
      type: String,
    },
    genre: [String],
    director: String,
    cast: [String],
    isDeleted: {
      type: Boolean,
      default: false,
      index: true,
    },
  },
  { timestamps: true }
);

// Create compound index for better search performance
movieSchema.index({ title: 'text', description: 'text' });
movieSchema.index({ rating: -1, releaseDate: -1 });

module.exports = mongoose.model('Movie', movieSchema);
