const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { createBooking, getMyBookings } = require('../controllers/bookingsController');

router.post('/', auth, createBooking);
router.get('/me', auth, getMyBookings);

module.exports = router;
