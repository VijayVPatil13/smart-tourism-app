const TourismPlace = require('../models/TourismPlace');

// GET /api/tourism
const getAllPlaces = async (req, res) => {
  try {
    const places = await TourismPlace.find({ isActive: true }).sort({ createdAt: -1 });
    res.json(places);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// GET /api/tourism/:id
const getPlaceById = async (req, res) => {
  try {
    const place = await TourismPlace.findById(req.params.id);
    if (!place) return res.status(404).json({ message: 'Place not found' });
    res.json(place);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// GET /api/tourism/search?q=&city=&state=&category=
const searchPlaces = async (req, res) => {
  try {
    const { q, city, state, category } = req.query;
    const filter = { isActive: true };
    if (q) filter.$or = [
      { name: new RegExp(q, 'i') },
      { description: new RegExp(q, 'i') },
      { 'location.city': new RegExp(q, 'i') },
    ];
    if (city) filter['location.city'] = new RegExp(city, 'i');
    if (state) filter['location.state'] = new RegExp(state, 'i');
    if (category) filter.category = category;

    const places = await TourismPlace.find(filter);
    res.json(places);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// POST /api/tourism (admin)
const createPlace = async (req, res) => {
  try {
    const place = await TourismPlace.create(req.body);
    res.status(201).json(place);
  } catch (err) { res.status(400).json({ message: err.message }); }
};

// PUT /api/tourism/:id (admin)
const updatePlace = async (req, res) => {
  try {
    const place = await TourismPlace.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!place) return res.status(404).json({ message: 'Place not found' });
    res.json(place);
  } catch (err) { res.status(400).json({ message: err.message }); }
};

// DELETE /api/tourism/:id (admin)
const deletePlace = async (req, res) => {
  try {
    await TourismPlace.findByIdAndUpdate(req.params.id, { isActive: false });
    res.json({ message: 'Place removed' });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

module.exports = { getAllPlaces, getPlaceById, searchPlaces, createPlace, updatePlace, deletePlace };
