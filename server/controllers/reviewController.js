const Review = require('../models/Review');
const TourismPlace = require('../models/TourismPlace');
const { submitReviewToBlockchain } = require('../blockchain/blockchainService');

// POST /api/reviews
const createReview = async (req, res) => {
  try {
    const { place_id, rating, comment } = req.body;

    const existing = await Review.findOne({ user_id: req.user._id, place_id });
    if (existing) return res.status(400).json({ message: 'You already reviewed this place' });

    // Submit to simulated blockchain
    const blockchainResult = await submitReviewToBlockchain({
      user_id: req.user._id, place_id, rating, comment,
    });

    const review = await Review.create({
      user_id: req.user._id, place_id, rating, comment,
      blockchain_tx_hash: blockchainResult.tx_hash,
      block_number: blockchainResult.block_number,
      verified: true,
    });

    // Update place rating
    const allReviews = await Review.find({ place_id });
    const avgRating = allReviews.reduce((a, r) => a + r.rating, 0) / allReviews.length;
    await TourismPlace.findByIdAndUpdate(place_id, {
      rating: Math.round(avgRating * 10) / 10,
      totalReviews: allReviews.length,
    });

    res.status(201).json(review);
  } catch (err) { res.status(400).json({ message: err.message }); }
};

// GET /api/reviews/:place_id
const getPlaceReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ place_id: req.params.place_id })
      .populate('user_id', 'name')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// GET /api/reviews/blockchain (all blockchain-verified reviews)
const getBlockchainLedger = async (req, res) => {
  try {
    const reviews = await Review.find({ verified: true })
      .populate('user_id', 'name')
      .populate('place_id', 'name location')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

module.exports = { createReview, getPlaceReviews, getBlockchainLedger };
