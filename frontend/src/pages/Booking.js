import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Typography, Box, TextField, Button } from '@mui/material';
import AuthContext from '../context/AuthContext';

const Booking = () => {
  const { showId } = useParams();
  const [show, setShow] = useState(null);
  const [seats, setSeats] = useState(1);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchShow = async () => {
      try {
        const res = await axios.get(`/api/shows/${showId}`);
        setShow(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchShow();
  }, [showId]);

  const handleBook = async () => {
    if (!user) return navigate('/login');
    try {
      await axios.post('/api/bookings', { showId, seats });
      alert('Booking successful');
      navigate('/my-bookings');
    } catch (err) {
      alert(err.response?.data?.message || 'Booking failed');
    }
  };

  if (!show) return <Container sx={{ py: 6 }}><Typography>Loading...</Typography></Container>;

  return (
    <Container maxWidth="sm" sx={{ py: 6 }}>
      <Typography variant="h4" gutterBottom>{show.title}</Typography>
      <Typography variant="body1" paragraph>{show.description}</Typography>
      <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 2 }}>
        <TextField label="Seats" type="number" value={seats} onChange={(e) => setSeats(Number(e.target.value))} inputProps={{ min: 1, max: show.seatsAvailable }} />
        <Typography>${(seats * show.price).toFixed(2)}</Typography>
      </Box>
      <Button variant="contained" onClick={handleBook}>Confirm Booking</Button>
    </Container>
  );
};

export default Booking;
