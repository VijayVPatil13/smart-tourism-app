const express = require('express');
const router = express.Router();
const { createBooking, getUserBookings, getAllBookings, approveBooking } = require('../controllers/bookingController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');

router.post('/', protect, createBooking);
router.get('/user', protect, getUserBookings);
router.get('/admin', protect, adminOnly, getAllBookings);
router.patch('/:id/approve', protect, adminOnly, approveBooking);

module.exports = router;
