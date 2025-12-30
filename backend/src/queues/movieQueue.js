const Queue = require('bull');
const Movie = require('../models/Movie');

// Create a queue for movie insertion
const movieQueue = new Queue('movie-insertion', process.env.REDIS_URL || 'redis://127.0.0.1:6379');

// Process the queue - batch insert movies
movieQueue.process(async (job) => {
  const { movies } = job.data;

  try {
    // Insert in batches of 100
    const batchSize = 100;
    for (let i = 0; i < movies.length; i += batchSize) {
      const batch = movies.slice(i, i + batchSize);
      await Movie.insertMany(batch, { ordered: false }).catch((err) => {
        // Ignore duplicate key errors for movies that already exist
        if (err.code !== 11000) {
          throw err;
        }
      });

      job.progress(Math.round(((i + batchSize) / movies.length) * 100));
    }

    return {
      success: true,
      inserted: movies.length,
    };
  } catch (error) {
    throw new Error(`Failed to insert movies: ${error.message}`);
  }
});

// Add movies to queue
const addMoviesToQueue = async (movies) => {
  try {
    const job = await movieQueue.add(
      { movies },
      {
        attempts: 3,
        backoff: {
          type: 'exponential',
          delay: 2000,
        },
        removeOnComplete: true,
      }
    );

    return job;
  } catch (error) {
    console.error('Error adding movies to queue:', error);
    throw error;
  }
};

// Event handlers
movieQueue.on('completed', (job) => {
  console.log(`Job ${job.id} completed:`, job.returnvalue);
});

movieQueue.on('failed', (job, err) => {
  console.error(`Job ${job.id} failed:`, err.message);
});

module.exports = {
  movieQueue,
  addMoviesToQueue,
};
