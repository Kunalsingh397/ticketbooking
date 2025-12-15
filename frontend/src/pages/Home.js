import React from 'react';
import { Box, Container, Typography, Button, Grid, Card, CardContent, CardMedia, CardActions } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const featuredShows = [
  {
    id: 1,
    title: 'The Phantom of the Opera',
    description: 'Experience the magic of the longest-running Broadway musical in history.',
    image: 'https://source.unsplash.com/random/400x300?theater,opera',
    date: '2023-12-25',
  },
  {
    id: 2,
    title: 'Hamilton',
    description: 'The story of America\'s Founding Father Alexander Hamilton.',
    image: 'https://source.unsplash.com/random/400x300?hamilton,musical',
    date: '2023-12-30',
  },
  {
    id: 3,
    title: 'The Lion King',
    description: 'Disney\'s award-winning musical brings the African savanna to life.',
    image: 'https://source.unsplash.com/random/400x300?lion,king,musical',
    date: '2024-01-05',
  },
];

const Home = () => {
  const navigate = useNavigate();

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'white',
          py: 8,
          textAlign: 'center',
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7))',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
            Book Your Perfect Theater Experience
          </Typography>
          <Typography variant="h5" gutterBottom sx={{ mb: 4, opacity: 0.9 }}>
            Discover and book tickets for the best shows, plays, and musicals in town.
          </Typography>
          <Button
            variant="contained"
            color="secondary"
            size="large"
            onClick={() => navigate('/shows')}
            sx={{ mt: 2, px: 4, py: 1.5, fontSize: '1.1rem' }}
          >
            Browse Shows
          </Button>
        </Container>
      </Box>

      {/* Featured Shows */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Typography variant="h4" component="h2" gutterBottom sx={{ mb: 4, fontWeight: 'bold' }}>
          Featured Shows
        </Typography>
        <Grid container spacing={4}>
          {featuredShows.map((show) => (
            <Grid item key={show.id} xs={12} sm={6} md={4}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', transition: 'transform 0.3s', '&:hover': { transform: 'translateY(-8px)' } }}>
                <CardMedia
                  component="img"
                  height="200"
                  image={show.image}
                  alt={show.title}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography gutterBottom variant="h5" component="h3">
                    {show.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {show.description}
                  </Typography>
                  <Typography variant="body2" color="primary" fontWeight="bold">
                    {new Date(show.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </Typography>
                </CardContent>
                <CardActions sx={{ p: 2 }}>
                  <Button
                    size="small"
                    color="primary"
                    variant="outlined"
                    fullWidth
                    onClick={() => navigate(`/booking/${show.id}`)}
                  >
                    Book Now
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Call to Action */}
      <Box sx={{ bgcolor: 'grey.100', py: 8 }}>
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <Typography variant="h4" component="h2" gutterBottom sx={{ mb: 2, fontWeight: 'bold' }}>
            Never Miss a Show Again
          </Typography>
          <Typography variant="h6" color="text.secondary" paragraph sx={{ mb: 4 }}>
            Sign up now to get exclusive access to pre-sale tickets, special offers, and personalized recommendations.
          </Typography>
          <Button
            variant="contained"
            color="primary"
            size="large"
            onClick={() => navigate('/register')}
            sx={{ px: 4, py: 1.5, fontSize: '1.1rem' }}
          >
            Create Free Account
          </Button>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;
