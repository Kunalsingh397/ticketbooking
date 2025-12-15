const Booking = require('../models/Booking');
const Show = require('../models/Show');

exports.createBooking = async (req, res) => {
  const { showId, seats } = req.body;
  try {
    const show = await Show.findById(showId);
    if (!show) return res.status(404).json({ message: 'Show not found' });
    if (show.seatsAvailable < seats) return res.status(400).json({ message: 'Not enough seats' });

    const totalPrice = seats * show.price;
    const booking = new Booking({ user: req.user._id, show: show._id, seats, totalPrice });
    await booking.save();

    show.seatsAvailable = show.seatsAvailable - seats;
    await show.save();

    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).populate('show');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
