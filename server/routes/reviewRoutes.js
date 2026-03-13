const express = require('express');
const router = express.Router();
const { createReview, getPlaceReviews, getBlockchainLedger } = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, createReview);
router.get('/blockchain', getBlockchainLedger);
router.get('/:place_id', getPlaceReviews);

module.exports = router;
