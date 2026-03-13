const mongoose = require('mongoose');

const tourismPlaceSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  location: {
    city: { type: String, required: true },
    state: { type: String, required: true },
    country: { type: String, default: 'India' },
  },
  description: { type: String, required: true },
  images: [{ type: String }],
  environment_status: {
    type: String,
    enum: ['Excellent', 'Good', 'Moderate', 'Poor'],
    default: 'Good',
  },
  price: { type: Number, required: true },
  category: {
    type: String,
    enum: ['Beach', 'Mountain', 'Heritage', 'Wildlife', 'Adventure', 'Cultural', 'Religious'],
    default: 'Cultural',
  },
  rating: { type: Number, default: 0 },
  totalReviews: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('TourismPlace', tourismPlaceSchema);
