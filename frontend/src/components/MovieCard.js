import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  CardContent,
  CardActions,
  Button,
  Typography,
  Box,
  Rating,
  Chip,
} from '@mui/material';

export const MovieCard = ({ movie, onEdit, onDelete, isAdmin = false }) => {
  const navigate = useNavigate();

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.2s',
        '&:hover': {
          transform: 'translateY(-5px)',
        },
      }}
    >
      {movie.posterUrl && (
        <Box
          component="img"
          src={movie.posterUrl}
          alt={movie.title}
          sx={{
            width: '100%',
            height: 300,
            objectFit: 'cover',
          }}
        />
      )}

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography gutterBottom variant="h6" component="div" noWrap>
          {movie.title}
        </Typography>

        <Box sx={{ mb: 2 }}>
          <Rating value={movie.rating / 2} readOnly precision={0.5} size="small" />
          <Typography variant="caption" sx={{ ml: 1 }}>
            {movie.rating}/10
          </Typography>
        </Box>

        <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
          {movie.description?.substring(0, 100)}...
        </Typography>

        {movie.genre && movie.genre.length > 0 && (
          <Box sx={{ mb: 1 }}>
            {movie.genre.slice(0, 2).map((g, idx) => (
              <Chip key={idx} label={g} size="small" sx={{ mr: 1 }} />
            ))}
          </Box>
        )}

        <Typography variant="caption" color="textSecondary">
          {movie.releaseDate && new Date(movie.releaseDate).getFullYear()}
          {movie.duration && ` • ${movie.duration} min`}
        </Typography>
      </CardContent>

      <CardActions>
        <Button size="small" onClick={() => navigate(`/movie/${movie._id}`)}>
          View Details
        </Button>
        {isAdmin && (
          <>
            <Button size="small" color="primary" onClick={() => onEdit(movie)}>
              Edit
            </Button>
            <Button size="small" color="error" onClick={() => onDelete(movie._id)}>
              Delete
            </Button>
          </>
        )}
      </CardActions>
    </Card>
  );
};
