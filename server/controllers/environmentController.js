const EnvironmentData = require('../models/EnvironmentData');
const TourismPlace = require('../models/TourismPlace');

// GET /api/environment
const getAllEnvironmentData = async (req, res) => {
  try {
    const data = await EnvironmentData.find()
      .populate('place_id', 'name location')
      .sort({ recorded_at: -1 });
    res.json(data);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// GET /api/environment/:place_id
const getPlaceEnvironment = async (req, res) => {
  try {
    const data = await EnvironmentData.findOne({ place_id: req.params.place_id })
      .populate('place_id', 'name location');
    if (!data) return res.status(404).json({ message: 'No environment data' });
    res.json(data);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// POST /api/environment (admin)
const addEnvironmentData = async (req, res) => {
  try {
    const data = await EnvironmentData.create(req.body);
    // Also update place environment_status
    await TourismPlace.findByIdAndUpdate(req.body.place_id, {
      environment_status: req.body.status,
    });
    res.status(201).json(data);
  } catch (err) { res.status(400).json({ message: err.message }); }
};

module.exports = { getAllEnvironmentData, getPlaceEnvironment, addEnvironmentData };
