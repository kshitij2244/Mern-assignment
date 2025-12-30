const Movie = require('../models/Movie');
const { addMoviesToQueue } = require('../queues/movieQueue');

// Sample IMDb Top 250 movies (simplified data)
const imdbMovies = [
  {
    title: 'The Shawshank Redemption',
    description: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
    rating: 9.3,
    releaseDate: new Date('1994-09-23'),
    duration: 142,
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BMDFlYTk1ZmEtYTZhYy00MWQ3LWE5ZmUtZjk5NjJlMzI5ODAyXkEyXkFqcGdeQXVyNjkwOTg4MTA@._V1_.jpg',
    imdbId: 'tt0111161',
    imdbUrl: 'https://www.imdb.com/title/tt0111161/',
    genre: ['Drama'],
    director: 'Frank Darabont',
    cast: ['Tim Robbins', 'Morgan Freeman'],
  },
  {
    title: 'The Godfather',
    description: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his youngest son.',
    rating: 9.2,
    releaseDate: new Date('1972-03-24'),
    duration: 175,
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTIxNy00ZTQ5LWI3NTAtYzk5N2I2NzI2ZmVkXkEyXkFqcGdeQXVyNzc5MjA3OA@@._V1_.jpg',
    imdbId: 'tt0068646',
    imdbUrl: 'https://www.imdb.com/title/tt0068646/',
    genre: ['Crime', 'Drama'],
    director: 'Francis Ford Coppola',
    cast: ['Marlon Brando', 'Al Pacino'],
  },
  {
    title: 'The Dark Knight',
    description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests to fight injustice.',
    rating: 9.0,
    releaseDate: new Date('2008-07-18'),
    duration: 152,
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODA4Nzc3Mw@@._V1_.jpg',
    imdbId: 'tt0468569',
    imdbUrl: 'https://www.imdb.com/title/tt0468569/',
    genre: ['Action', 'Crime', 'Drama'],
    director: 'Christopher Nolan',
    cast: ['Christian Bale', 'Heath Ledger'],
  },
  {
    title: 'Pulp Fiction',
    description: 'The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.',
    rating: 8.9,
    releaseDate: new Date('1994-10-14'),
    duration: 154,
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BNGNhMDIzZTUtNTBlZi00MTRlLWFjM2ItMDJmMGFlY2Y3YzA1XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_.jpg',
    imdbId: 'tt0110912',
    imdbUrl: 'https://www.imdb.com/title/tt0110912/',
    genre: ['Crime', 'Drama'],
    director: 'Quentin Tarantino',
    cast: ['John Travolta', 'Uma Thurman', 'Samuel L. Jackson'],
  },
  {
    title: 'Forrest Gump',
    description: 'The presidencies of Kennedy and Johnson, the Vietnam War, and other historical events unfold through the perspective of an Alabama man with a low IQ but a high sense of honor.',
    rating: 8.8,
    releaseDate: new Date('1994-07-06'),
    duration: 142,
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BNWIwODRlZTUtY2U3ZS00Yzg1LWJhNzYtMmZiYmEySmGeZmU@._V1_.jpg',
    imdbId: 'tt0109830',
    imdbUrl: 'https://www.imdb.com/title/tt0109830/',
    genre: ['Drama', 'Romance'],
    director: 'Robert Zemeckis',
    cast: ['Tom Hanks', 'Gary Sinise'],
  },
  {
    title: 'Inception',
    description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea.',
    rating: 8.8,
    releaseDate: new Date('2010-07-16'),
    duration: 148,
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BMjAxMzc5ZDctNDg2YS00MDAzLWFmZTEtOWY4NTM3MDVmNTVmXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_.jpg',
    imdbId: 'tt1375666',
    imdbUrl: 'https://www.imdb.com/title/tt1375666/',
    genre: ['Action', 'Sci-Fi', 'Thriller'],
    director: 'Christopher Nolan',
    cast: ['Leonardo DiCaprio', 'Marion Cotillard'],
  },
];

// Function to seed initial movies using queue
const seedMovies = async () => {
  try {
    // Check if movies already exist
    const existingCount = await Movie.countDocuments();
    if (existingCount > 0) {
      console.log('Movies already exist in database. Skipping seed.');
      return;
    }

    console.log('Starting to seed movies...');
    const job = await addMoviesToQueue(imdbMovies);
    console.log(`Movies added to queue. Job ID: ${job.id}`);
  } catch (error) {
    console.error('Error seeding movies:', error);
  }
};

module.exports = {
  seedMovies,
  imdbMovies,
};
