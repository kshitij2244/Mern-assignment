import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  Typography,
  CircularProgress,
  Alert,
  Grid,
  Pagination,
} from '@mui/material';
import { Edit, Delete } from '@mui/icons-material';
import { movieAPI } from '../services/api';

export const ManageMoviesPage = () => {
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingMovie, setEditingMovie] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({});

  const limit = 10;

  useEffect(() => {
    fetchMovies();
  }, [page]);

  const fetchMovies = async () => {
    try {
      setLoading(true);
      const response = await movieAPI.getAllMovies(page, limit);
      setMovies(response.data.data);
      setTotalPages(response.data.pagination.pages);
    } catch (error) {
      setError('Error fetching movies');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (movie) => {
    setEditingMovie(movie);
    setFormData({
      title: movie.title || '',
      description: movie.description || '',
      rating: movie.rating || '',
      duration: movie.duration || '',
      genre: (movie.genre || []).join(', '),
      director: movie.director || '',
    });
    setOpenDialog(true);
    setError('');
  };

  const handleClose = () => {
    setOpenDialog(false);
    setEditingMovie(null);
    setFormData({});
    setError('');
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    try {
      const submitData = {
        ...formData,
        rating: formData.rating ? parseFloat(formData.rating) : editingMovie.rating,
        duration: formData.duration ? parseInt(formData.duration) : editingMovie.duration,
        genre: formData.genre ? formData.genre.split(',').map((g) => g.trim()) : editingMovie.genre,
      };

      await movieAPI.updateMovie(editingMovie._id, submitData);
      setSuccess('Movie updated successfully!');
      setTimeout(() => {
        handleClose();
        fetchMovies();
      }, 1500);
    } catch (error) {
      setError(error.response?.data?.error || 'Error updating movie');
    }
  };

  const handleDelete = async (movieId) => {
    if (window.confirm('Are you sure you want to delete this movie?')) {
      try {
        await movieAPI.deleteMovie(movieId);
        setSuccess('Movie deleted successfully!');
        setTimeout(() => fetchMovies(), 1500);
      } catch (error) {
        setError(error.response?.data?.error || 'Error deleting movie');
      }
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4">📽️ Manage Movies</Typography>
        <Button
          variant="contained"
          onClick={() => navigate('/admin/add')}
        >
          Add New Movie
        </Button>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 3 }}>{success}</Alert>}

      {loading ? (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
          <CircularProgress />
        </Box>
      ) : movies.length > 0 ? (
        <>
          <TableContainer component={Paper}>
            <Table>
              <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
                <TableRow>
                  <TableCell><strong>Title</strong></TableCell>
                  <TableCell><strong>Rating</strong></TableCell>
                  <TableCell><strong>Release Date</strong></TableCell>
                  <TableCell><strong>Duration</strong></TableCell>
                  <TableCell align="center"><strong>Actions</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {movies.map((movie) => (
                  <TableRow key={movie._id} hover>
                    <TableCell>{movie.title}</TableCell>
                    <TableCell>{movie.rating}/10</TableCell>
                    <TableCell>
                      {movie.releaseDate
                        ? new Date(movie.releaseDate).toLocaleDateString()
                        : 'N/A'}
                    </TableCell>
                    <TableCell>{movie.duration} min</TableCell>
                    <TableCell align="center">
                      <IconButton
                        size="small"
                        color="primary"
                        onClick={() => handleEdit(movie)}
                      >
                        <Edit />
                      </IconButton>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => handleDelete(movie._id)}
                      >
                        <Delete />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {totalPages > 1 && (
            <Box display="flex" justifyContent="center" sx={{ mt: 4 }}>
              <Pagination
                count={totalPages}
                page={page}
                onChange={(e, value) => setPage(value)}
                color="primary"
              />
            </Box>
          )}
        </>
      ) : (
        <Typography color="textSecondary" sx={{ textAlign: 'center', mt: 4 }}>
          No movies found.
        </Typography>
      )}

      {/* Edit Dialog */}
      <Dialog open={openDialog} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>Edit Movie</DialogTitle>
        <DialogContent sx={{ mt: 2 }}>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                label="Title"
                name="title"
                value={formData.title || ''}
                onChange={handleFormChange}
                fullWidth
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Description"
                name="description"
                value={formData.description || ''}
                onChange={handleFormChange}
                fullWidth
                multiline
                rows={3}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="Rating (0-10)"
                name="rating"
                type="number"
                inputProps={{ min: 0, max: 10, step: 0.1 }}
                value={formData.rating || ''}
                onChange={handleFormChange}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="Duration (min)"
                name="duration"
                type="number"
                value={formData.duration || ''}
                onChange={handleFormChange}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Director"
                name="director"
                value={formData.director || ''}
                onChange={handleFormChange}
                fullWidth
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Genre (comma-separated)"
                name="genre"
                value={formData.genre || ''}
                onChange={handleFormChange}
                fullWidth
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSave} variant="contained">
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};
