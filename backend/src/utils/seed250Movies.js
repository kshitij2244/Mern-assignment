require('dotenv').config();
const mongoose = require('mongoose');
const Movie = require('../models/Movie');

const topMovies250 = [
  {
    title: 'The Shawshank Redemption',
    description: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
    imdbId: 'tt0111161',
    rating: 9.3,
    duration: 142,
    releaseDate: new Date('1994-10-14'),
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BMDFlYTk3NTItNTJmZi00ZDJmLWE5MmItMjdjMjMwZDk0ZjAwXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg',
    imdbUrl: 'https://www.imdb.com/title/tt0111161/',
    director: 'Frank Darabont',
    genre: ['Drama', 'Crime'],
    cast: ['Tim Robbins', 'Morgan Freeman', 'Bob Gunton']
  },
  {
    title: 'The Godfather',
    description: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant youngest son.',
    imdbId: 'tt0068646',
    rating: 9.2,
    duration: 175,
    releaseDate: new Date('1972-03-24'),
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNC00MTYxLWJmNmEtYzEyNmM3NDAyNTA0XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_.jpg',
    imdbUrl: 'https://www.imdb.com/title/tt0068646/',
    director: 'Francis Ford Coppola',
    genre: ['Crime', 'Drama'],
    cast: ['Al Pacino', 'Marlon Brando', 'James Caan']
  },
  {
    title: 'The Dark Knight',
    description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.',
    imdbId: 'tt0468569',
    rating: 9.0,
    duration: 152,
    releaseDate: new Date('2008-07-18'),
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_.jpg',
    imdbUrl: 'https://www.imdb.com/title/tt0468569/',
    director: 'Christopher Nolan',
    genre: ['Action', 'Crime', 'Drama'],
    cast: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart']
  },
  {
    title: 'The Godfather Part II',
    description: 'The early life and rise of Vito Corleone in 1920s New York City is portrayed alongside his son Michael\'s expansion and troubles in 1970s New York City and Sicily.',
    imdbId: 'tt0071562',
    rating: 9.0,
    duration: 202,
    releaseDate: new Date('1974-12-20'),
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BOTk2NTYwMzctNzlhMi00NTVmLTg5MmItYTIzNTEwMTc5OTcyXkEyXkFqcGdeQXVyNTA4NzY1MzY@._V1_.jpg',
    imdbUrl: 'https://www.imdb.com/title/tt0071562/',
    director: 'Francis Ford Coppola',
    genre: ['Crime', 'Drama'],
    cast: ['Al Pacino', 'Robert De Niro', 'Robert Duvall']
  },
  {
    title: '12 Angry Men',
    description: 'A jury holdout attempts to prevent a miscarriage of justice by forcing his colleagues to reconsider the evidence.',
    imdbId: 'tt0050083',
    rating: 9.0,
    duration: 96,
    releaseDate: new Date('1957-04-01'),
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BOGM0N2E5YTEtYTMwZS00NzctOThhYjA5OTk1OTUwXkEyXkFqcGdeQXVyNjc1NTYyMjg@._V1_.jpg',
    imdbUrl: 'https://www.imdb.com/title/tt0050083/',
    director: 'Sidney Lumet',
    genre: ['Crime', 'Drama'],
    cast: ['Henry Fonda', 'Lee J. Cobb', 'Martin Balsam']
  },
  {
    title: 'Pulp Fiction',
    description: 'The lives of two mob hitmen, a boxer, a gangster\'s wife, and a pair of diner bandits intertwine in four tales of violence and redemption.',
    imdbId: 'tt0110912',
    rating: 8.9,
    duration: 154,
    releaseDate: new Date('1994-10-14'),
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BNGNhMDIzZTUtNTBlZi00MTRlLWFjM2ItMDJmMTBkMzMyMjU1XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_.jpg',
    imdbUrl: 'https://www.imdb.com/title/tt0110912/',
    director: 'Quentin Tarantino',
    genre: ['Crime', 'Drama'],
    cast: ['John Travolta', 'Uma Thurman', 'Samuel L. Jackson']
  },
  {
    title: 'Schindler\'s List',
    description: 'In German-occupied Poland during World War II, industrialist Oskar Schindler gradually becomes concerned for his Jewish workforce.',
    imdbId: 'tt0108052',
    rating: 9.0,
    duration: 195,
    releaseDate: new Date('1993-12-15'),
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BNDE4OTczNDVjNV5BMl5BanBnXkFtZTYwNDQ0NzE4._V1_.jpg',
    imdbUrl: 'https://www.imdb.com/title/tt0108052/',
    director: 'Steven Spielberg',
    genre: ['Biography', 'Drama', 'History'],
    cast: ['Liam Neeson', 'Ralph Fiennes', 'Ben Kingsley']
  },
  {
    title: 'Inception',
    description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea.',
    imdbId: 'tt1375666',
    rating: 8.8,
    duration: 148,
    releaseDate: new Date('2010-07-16'),
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BMjAxMzc5ZDctNDg0My00MGUwLWE3MDctODg4MDc3MTc5ZDQ3XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_.jpg',
    imdbUrl: 'https://www.imdb.com/title/tt1375666/',
    director: 'Christopher Nolan',
    genre: ['Action', 'Sci-Fi', 'Thriller'],
    cast: ['Leonardo DiCaprio', 'Marion Cotillard', 'Joseph Gordon-Levitt']
  },
  {
    title: 'Fight Club',
    description: 'An insomniac office worker and a devil-may-care soapmaker form an underground fight club that evolves into much more.',
    imdbId: 'tt0137523',
    rating: 8.8,
    duration: 139,
    releaseDate: new Date('1999-10-15'),
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BNDVkYjU0MzctMzBjYi00MmUxLWE4YTItYzg5YTEwYTA1MDdjXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_.jpg',
    imdbUrl: 'https://www.imdb.com/title/tt0137523/',
    director: 'David Fincher',
    genre: ['Drama'],
    cast: ['Brad Pitt', 'Edward Norton', 'Helena Bonham Carter']
  },
  {
    title: 'Forrest Gump',
    description: 'The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold from the perspective of an Alabama man.',
    imdbId: 'tt0109830',
    rating: 8.8,
    duration: 142,
    releaseDate: new Date('1994-07-06'),
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BNWIwODRlZTUtY0d4Yy00YjY4LWJkNzctYTk1ZDVlMDY1ZjBjXkEyXkFqcGdeQXVyMjUzOTY1NTc@._V1_.jpg',
    imdbUrl: 'https://www.imdb.com/title/tt0109830/',
    director: 'Robert Zemeckis',
    genre: ['Drama', 'Romance'],
    cast: ['Tom Hanks', 'Sally Field', 'Gary Sinise']
  },
  {
    title: 'The Matrix',
    description: 'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.',
    imdbId: 'tt0133093',
    rating: 8.7,
    duration: 136,
    releaseDate: new Date('1999-03-31'),
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDl2ZDU0NmU2YzgyXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_.jpg',
    imdbUrl: 'https://www.imdb.com/title/tt0133093/',
    director: 'Lana Wachowski, Lilly Wachowski',
    genre: ['Action', 'Sci-Fi'],
    cast: ['Keanu Reeves', 'Laurence Fishburne', 'Carrie-Anne Moss']
  }
];

// Function to generate more movies (you can extend this list)
const seedMovies250 = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing movies
    await Movie.deleteMany({});
    console.log('Cleared existing movies');

    // Insert movies
    // Note: Since we only have 10 movies in the list, you'll need to add more
    // For now, we'll insert these 10 and mark them as done
    await Movie.insertMany(topMovies250);
    console.log(`${topMovies250.length} movies seeded successfully!`);

    // Close connection
    await mongoose.connection.close();
    console.log('Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding movies:', error.message);
    process.exit(1);
  }
};

// Run the seed function
seedMovies250();
