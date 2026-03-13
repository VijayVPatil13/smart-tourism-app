const express = require('express');
const router = express.Router();
const { getAllPlaces, getPlaceById, searchPlaces, createPlace, updatePlace, deletePlace } = require('../controllers/tourismController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');

router.get('/', getAllPlaces);
router.get('/search', searchPlaces);
router.get('/:id', getPlaceById);
router.post('/', protect, adminOnly, createPlace);
router.put('/:id', protect, adminOnly, updatePlace);
router.delete('/:id', protect, adminOnly, deletePlace);

module.exports = router;
