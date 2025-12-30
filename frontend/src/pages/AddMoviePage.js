import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Box,
  TextField,
  Button,
  Typography,
  Alert,
  CircularProgress,
  Grid,
} from '@mui/material';
import { movieAPI } from '../services/api';

export const AddMoviePage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    rating: '',
    releaseDate: '',
    duration: '',
    posterUrl: '',
    imdbId: '',
    imdbUrl: '',
    genre: '',
    director: '',
    cast: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title) {
      setError('Movie title is required');
      return;
    }

    setLoading(true);
    try {
      const submitData = {
        ...formData,
        rating: formData.rating ? parseFloat(formData.rating) : 0,
        duration: formData.duration ? parseInt(formData.duration) : null,
        genre: formData.genre ? formData.genre.split(',').map((g) => g.trim()) : [],
        cast: formData.cast ? formData.cast.split(',').map((c) => c.trim()) : [],
      };

      await movieAPI.createMovie(submitData);
      setSuccess('Movie added successfully!');
      setTimeout(() => navigate('/'), 2000);
    } catch (err) {
      setError(err.response?.data?.error || 'Error adding movie');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" sx={{ mb: 4 }}>
        ➕ Add New Movie
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 3 }}>{success}</Alert>}

      <Box component="form" onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField
              label="Movie Title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              fullWidth
              required
              disabled={loading}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              fullWidth
              multiline
              rows={3}
              disabled={loading}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              label="IMDb Rating (0-10)"
              name="rating"
              type="number"
              inputProps={{ min: 0, max: 10, step: 0.1 }}
              value={formData.rating}
              onChange={handleChange}
              disabled={loading}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              label="Duration (minutes)"
              name="duration"
              type="number"
              value={formData.duration}
              onChange={handleChange}
              disabled={loading}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              label="Release Date"
              name="releaseDate"
              type="date"
              value={formData.releaseDate}
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
              disabled={loading}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              label="IMDb ID"
              name="imdbId"
              value={formData.imdbId}
              onChange={handleChange}
              disabled={loading}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              label="Poster URL"
              name="posterUrl"
              value={formData.posterUrl}
              onChange={handleChange}
              fullWidth
              disabled={loading}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              label="IMDb URL"
              name="imdbUrl"
              value={formData.imdbUrl}
              onChange={handleChange}
              fullWidth
              disabled={loading}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              label="Director"
              name="director"
              value={formData.director}
              onChange={handleChange}
              fullWidth
              disabled={loading}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              label="Genre (comma-separated)"
              name="genre"
              value={formData.genre}
              onChange={handleChange}
              fullWidth
              placeholder="e.g., Drama, Crime, Thriller"
              disabled={loading}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              label="Cast (comma-separated)"
              name="cast"
              value={formData.cast}
              onChange={handleChange}
              fullWidth
              placeholder="e.g., Actor1, Actor2, Actor3"
              disabled={loading}
            />
          </Grid>

          <Grid item xs={12} sx={{ display: 'flex', gap: 2, mt: 2 }}>
            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={loading}
              sx={{ flex: 1 }}
            >
              {loading ? <CircularProgress size={24} /> : 'Add Movie'}
            </Button>
            <Button
              type="button"
              variant="outlined"
              size="large"
              onClick={() => navigate('/')}
              disabled={loading}
              sx={{ flex: 1 }}
            >
              Cancel
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};
