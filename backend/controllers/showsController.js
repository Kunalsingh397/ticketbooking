const Show = require('../models/Show');

exports.getAllShows = async (req, res) => {
  try {
    const shows = await Show.find().sort({ date: 1 });
    res.json(shows);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.getShow = async (req, res) => {
  try {
    const show = await Show.findById(req.params.id);
    if (!show) return res.status(404).json({ message: 'Show not found' });
    res.json(show);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Simple seed endpoint to add sample shows (for dev)
exports.seed = async (req, res) => {
  try {
    const samples = [
      { title: 'Phantom of the Opera', description: 'Classic musical', date: new Date(), image: '', price: 35 },
      { title: 'Hamilton', description: 'Musical', date: new Date(Date.now() + 86400000 * 10), image: '', price: 50 },
    ];
    await Show.insertMany(samples);
    res.json({ message: 'Seeded shows' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
