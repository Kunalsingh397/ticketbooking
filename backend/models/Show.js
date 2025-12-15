const mongoose = require('mongoose');

const ShowSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    date: { type: Date, required: true },
    image: { type: String },
    price: { type: Number, default: 20 },
    seatsAvailable: { type: Number, default: 100 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Show', ShowSchema);
