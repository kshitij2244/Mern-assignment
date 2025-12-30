const mongoose = require('mongoose');
const Movie = require('./src/models/Movie');
require('dotenv').config();

const movieUpdate = {
  title: 'The Shawshank Redemption',
  description: 'Two imprisoned men bond over years, finding redemption through acts of decency and hope.',
  rating: 9.2,
  releaseDate: new Date('1994-09-24'),
  duration: 142,
  posterUrl: 'https://m.media-amazon.com/images/M/MV5BMDFkYTc0MGEtZmRhMC00ZDIyLTgxNTEtODI3ZGFjY2FkZTY3XkEyXkFqcGc@._V1_.jpg',
  imdbId: 'tt0111161',
  imdbUrl: 'https://www.imdb.com/title/tt0111161/',
  director: 'Frank Darabont',
  genre: ['Drama'],
  cast: ['Tim Robbins', 'Morgan Freeman', 'Bob Gunton']
};

async function updateMovie() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    const result = await Movie.findOneAndUpdate(
      { imdbId: 'tt0111161' },
      movieUpdate,
      { new: true }
    );
    
    if (result) {
      console.log('✅ Movie updated successfully:');
      console.log(`Title: ${result.title}`);
      console.log(`Rating: ${result.rating}`);
      console.log(`Release Date: ${result.releaseDate.toDateString()}`);
      console.log(`Duration: ${result.duration} minutes`);
      console.log(`Director: ${result.director}`);
      console.log(`Cast: ${result.cast.join(', ')}`);
    } else {
      console.log('❌ Movie not found');
    }
    
    await mongoose.disconnect();
  } catch (error) {
    console.error('Error:', error.message);
    await mongoose.disconnect();
  }
}

updateMovie();
