import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Grid,
  Box,
  CircularProgress,
  TextField,
  Button,
  Pagination,
  Typography,
} from '@mui/material';
import { movieAPI } from '../services/api';
import { MovieCard } from '../components/MovieCard';
import { useAuth } from '../context/AuthContext';

export const SearchPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [hasSearched, setHasSearched] = useState(false);
  const { isAdmin } = useAuth();

  const limit = 10;

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      return;
    }

    try {
      setLoading(true);
      setPage(1);
      const response = await movieAPI.searchMovies(searchQuery, 1, limit);
      setMovies(response.data.data);
      setTotalPages(response.data.pagination.pages);
      setHasSearched(true);
    } catch (error) {
      console.error('Error searching movies:', error);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = async (e, newPage) => {
    try {
      setLoading(true);
      const response = await movieAPI.searchMovies(searchQuery, newPage, limit);
      setMovies(response.data.data);
      setPage(newPage);
      window.scrollTo(0, 0);
    } catch (error) {
      console.error('Error fetching page:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (movieId) => {
    if (window.confirm('Are you sure you want to delete this movie?')) {
      try {
        await movieAPI.deleteMovie(movieId);
        handleSearch({ preventDefault: () => {} });
      } catch (error) {
        console.error('Error deleting movie:', error);
      }
    }
  };

  const handleEdit = (movie) => {
    // Navigate to manage page to edit
    navigate('/admin/manage');
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" sx={{ mb: 4 }}>
        🔍 Search Movies
      </Typography>

      <Box component="form" onSubmit={handleSearch} sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <TextField
            fullWidth
            placeholder="Search by movie name or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            variant="outlined"
          />
          <Button variant="contained" type="submit" sx={{ px: 4 }}>
            Search
          </Button>
        </Box>
      </Box>

      {loading ? (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
          <CircularProgress />
        </Box>
      ) : hasSearched ? (
        <>
          {movies.length > 0 ? (
            <>
              <Typography sx={{ mb: 3 }}>
                Found {movies.length} movie(s) matching your search
              </Typography>

              <Grid container spacing={3} sx={{ mb: 4 }}>
                {movies.map((movie) => (
                  <Grid item xs={12} sm={6} md={4} lg={3} key={movie._id}>
                    <MovieCard
                      movie={movie}
                      isAdmin={isAdmin}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                    />
                  </Grid>
                ))}
              </Grid>

              {totalPages > 1 && (
                <Box display="flex" justifyContent="center" sx={{ mt: 4 }}>
                  <Pagination
                    count={totalPages}
                    page={page}
                    onChange={handlePageChange}
                    color="primary"
                  />
                </Box>
              )}
            </>
          ) : (
            <Typography color="textSecondary" sx={{ mt: 4 }}>
              No movies found matching your search query.
            </Typography>
          )}
        </>
      ) : null}
    </Container>
  );
};
