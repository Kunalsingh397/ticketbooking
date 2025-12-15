import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Container, Grid, Card, CardMedia, CardContent, Typography, CardActions, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const fallbackShows = [
  {
    _id: 'demo-1',
    title: 'Inception',
    description: 'A mind-bending thriller by Christopher Nolan.',
    price: 14.99,
    date: '2025-01-20',
    image: 'https://m.media-amazon.com/images/I/51zUbui+gbL._AC_.jpg',
  },
  {
    _id: 'demo-2',
    title: 'Interstellar',
    description: 'Epic sci-fi journey through space and time.',
    price: 15.99,
    date: '2025-02-10',
    image: 'https://m.media-amazon.com/images/I/71n58xDkW-L._AC_SL1000_.jpg',
  },
  {
    _id: 'demo-3',
    title: 'The Dark Knight',
    description: 'Gotham’s protector faces his greatest foe.',
    price: 12.99,
    date: '2025-03-05',
    image: 'https://m.media-amazon.com/images/I/51l5XzLJX+L._AC_.jpg',
  },
  {
    _id: 'demo-4',
    title: 'Oppenheimer',
    description: 'The story of J. Robert Oppenheimer and the atomic bomb.',
    price: 16.99,
    date: '2025-03-28',
    image: 'https://m.media-amazon.com/images/I/81T5JtS+4ZL._AC_SL1500_.jpg',
  },
  {
    _id: 'demo-5',
    title: 'Dune: Part Two',
    description: 'The saga continues on Arrakis.',
    price: 17.99,
    date: '2025-04-15',
    image: 'https://m.media-amazon.com/images/I/81fbav6ClIL._AC_SL1500_.jpg',
  },
  {
    _id: 'demo-6',
    title: 'Spider-Man: Across the Spider-Verse',
    description: 'Miles Morales returns for a new multiverse adventure.',
    price: 13.99,
    date: '2025-04-30',
    image: 'https://m.media-amazon.com/images/I/81Tql6c5C6L._AC_SL1500_.jpg',
  },
];

const Shows = () => {
  const [shows, setShows] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchShows = async () => {
      try {
        const res = await axios.get('/api/shows');
        const data = res.data;
        setShows(data && data.length ? data : fallbackShows);
      } catch (err) {
        console.error(err);
        setShows(fallbackShows);
      }
    };
    fetchShows();
  }, []);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>All Shows</Typography>
      <Grid container spacing={3}>
        {shows.map((show) => (
          <Grid item xs={12} sm={6} md={4} key={show._id}>
            <Card sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              {show.image && <CardMedia component="img" height="180" image={show.image} alt={show.title} />}
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h6">{show.title}</Typography>
                <Typography variant="body2" color="text.secondary">{show.description}</Typography>
                <Typography variant="subtitle2" color="primary" sx={{ mt: 1 }}>${show.price} · {new Date(show.date).toLocaleDateString()}</Typography>
              </CardContent>
              <CardActions>
                <Button size="small" onClick={() => navigate(`/booking/${show._id}`)}>Book</Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Shows;
