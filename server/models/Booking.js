const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  place_id: { type: mongoose.Schema.Types.ObjectId, ref: 'TourismPlace', required: true },
  booking_date: { type: Date, default: Date.now },
  travel_date: { type: Date, required: true },
  guests: { type: Number, default: 1, min: 1 },
  total_amount: { type: Number, required: true },
  tokens_used: { type: Number, default: 0 },
  discount_amount: { type: Number, default: 0 },
  status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
  tokens_rewarded: { type: Number, default: 0 },
  admin_note: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
