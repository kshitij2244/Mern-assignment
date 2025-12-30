const mongoose = require('mongoose');
const Movie = require('./src/models/Movie');
require('dotenv').config();

const movies = [
  {
    title: 'The Shawshank Redemption',
    description: 'Two imprisoned men bond over years, finding redemption through acts of decency and hope.',
    rating: 9.3,
    releaseDate: new Date('1994-09-23'),
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BMDFkYTc0MGEtZmRhMC00ZDIyLTgxNTEtODI3ZGFjY2FkZTY3XkEyXkFqcGc@._V1_.jpg',
    imdbId: 'tt0111161',
    imdbUrl: 'https://www.imdb.com/title/tt0111161/',
    director: 'Frank Darabont',
    genre: ['Drama'],
    cast: ['Tim Robbins', 'Morgan Freeman', 'Bob Gunton']
  },
  {
    title: 'The Godfather',
    description: 'The aging patriarch of an organized crime dynasty transfers control to his reluctant son.',
    rating: 9.2,
    releaseDate: new Date('1972-03-24'),
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwYS00ZjQ1LWFmNTEtODM1ZmRlY2RhZTRhXkEyXkFqcGc@._V1_.jpg',
    imdbId: 'tt0068646',
    imdbUrl: 'https://www.imdb.com/title/tt0068646/',
    director: 'Francis Ford Coppola',
    genre: ['Crime', 'Drama'],
    cast: ['Marlon Brando', 'Al Pacino', 'James Caan']
  },
  {
    title: 'The Dark Knight',
    description: 'Batman faces the Joker, a criminal mastermind who plunges Gotham into chaos.',
    rating: 9.0,
    releaseDate: new Date('2008-07-18'),
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_.jpg',
    imdbId: 'tt0468569',
    imdbUrl: 'https://www.imdb.com/title/tt0468569/',
    director: 'Christopher Nolan',
    genre: ['Action', 'Crime', 'Drama'],
    cast: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart']
  },
  {
    title: 'The Godfather Part II',
    description: 'The story of young Vito Corleone and the rise of his son Michael.',
    rating: 9.0,
    releaseDate: new Date('1974-12-20'),
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BMWMwMGQzZTItY2JlNC00OWZiLWIyMDAtZTM2ZTczZDc3OTk2XkEyXkFqcGc@._V1_.jpg',
    imdbId: 'tt0071562',
    imdbUrl: 'https://www.imdb.com/title/tt0071562/',
    director: 'Francis Ford Coppola',
    genre: ['Crime', 'Drama'],
    cast: ['Al Pacino', 'Robert De Niro', 'Diane Keaton']
  },
  {
    title: '12 Angry Men',
    description: 'A jury deliberates the guilt of a teenager accused of murder.',
    rating: 9.0,
    releaseDate: new Date('1957-04-10'),
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BMWU4N2YzYjMtYjJhNi00YzE5LTg3ZDQtYzAxYjRjNzQ0YjU0XkEyXkFqcGc@._V1_.jpg',
    imdbId: 'tt0050083',
    imdbUrl: 'https://www.imdb.com/title/tt0050083/',
    director: 'Sidney Lumet',
    genre: ['Drama'],
    cast: ['Henry Fonda', 'Lee J. Cobb', 'Martin Balsam']
  },
  {
    title: 'The Lord of the Rings: The Return of the King',
    description: 'The final confrontation for Middle-earth as Frodo reaches Mount Doom.',
    rating: 9.0,
    releaseDate: new Date('2003-12-17'),
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BNzA5ZDNlOTAtNWY2NS00ZWI5LTk2NjktN2UzYmVmYjZkYzE5XkEyXkFqcGc@._V1_.jpg',
    imdbId: 'tt0167260',
    imdbUrl: 'https://www.imdb.com/title/tt0167260/',
    director: 'Peter Jackson',
    genre: ['Adventure', 'Fantasy', 'Drama'],
    cast: ['Elijah Wood', 'Viggo Mortensen', 'Ian McKellen']
  },
  {
    title: 'Schindler\'s List',
    description: 'A businessman saves Jewish lives during the Holocaust.',
    rating: 9.0,
    releaseDate: new Date('1993-12-15'),
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BNDE4OTMxMTctNmRhYy00NWE2LTg1ZGItYmY4NTRmOTM3NTZhXkEyXkFqcGc@._V1_.jpg',
    imdbId: 'tt0108052',
    imdbUrl: 'https://www.imdb.com/title/tt0108052/',
    director: 'Steven Spielberg',
    genre: ['Biography', 'Drama', 'History'],
    cast: ['Liam Neeson', 'Ralph Fiennes', 'Ben Kingsley']
  }
];

async function addMovies() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    // Get list of existing IMDB IDs
    const existing = await Movie.find({}, { imdbId: 1 });
    const existingIds = new Set(existing.map(m => m.imdbId));
    
    // Filter movies that don't exist
    const moviesToAdd = movies.filter(m => !existingIds.has(m.imdbId));
    
    console.log(`Found ${moviesToAdd.length} new movies to add (${existing.length} already in DB)`);
    
    if (moviesToAdd.length > 0) {
      const result = await Movie.insertMany(moviesToAdd);
      console.log(`✅ Successfully added ${result.length} new movies`);
    }
    
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  } catch (error) {
    console.error('Error:', error.message);
    await mongoose.disconnect();
  }
}

addMovies();
