const mongoose = require('mongoose');

const environmentDataSchema = new mongoose.Schema({
  place_id: { type: mongoose.Schema.Types.ObjectId, ref: 'TourismPlace', required: true },
  aqi: { type: Number, default: 50 },           // Air Quality Index
  temperature: { type: Number, default: 28 },    // Celsius
  humidity: { type: Number, default: 65 },        // Percentage
  co2_level: { type: Number, default: 400 },      // ppm
  noise_level: { type: Number, default: 45 },     // dB
  crowd_density: { type: String, enum: ['Low', 'Moderate', 'High'], default: 'Moderate' },
  status: { type: String, enum: ['Excellent', 'Good', 'Moderate', 'Poor'], default: 'Good' },
  recorded_at: { type: Date, default: Date.now },
}, { timestamps: true });

module.exports = mongoose.model('EnvironmentData', environmentDataSchema);
