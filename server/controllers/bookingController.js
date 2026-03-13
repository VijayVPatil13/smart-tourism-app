const Booking = require('../models/Booking');
const Transaction = require('../models/Transaction');
const TourismPlace = require('../models/TourismPlace');
const { rewardTokens, revokeTokens } = require('../rewards/tokenService');
const User = require('../models/User');

const TOKEN_VALUE = 20;

// POST /api/bookings
const createBooking = async (req, res) => {
  try {
    const { place_id, travel_date, guests, tokens_used } = req.body;

    const place = await TourismPlace.findById(place_id);
    if (!place) return res.status(404).json({ message: 'Place not found' });

    const user = await User.findById(req.user._id);

    const guestCount = guests || 1;
    const baseAmount = place.price * guestCount;

    const requestedTokens = tokens_used || 0;

    // Maximum tokens allowed based on booking price
    const maxTokens = Math.floor(baseAmount / TOKEN_VALUE);

    // Safe token usage
    const usedTokens = Math.min(
      requestedTokens,
      user.token_balance,
      maxTokens
    );

    const discount = usedTokens * TOKEN_VALUE;

    const finalAmount = baseAmount - discount;

    const booking = await Booking.create({
      user_id: req.user._id,
      place_id,
      travel_date,
      guests: guestCount,
      total_amount: finalAmount,
      tokens_used: usedTokens,
      discount_amount: discount
    });

    // Deduct tokens from user
    user.token_balance -= usedTokens;
    await user.save();

    await Transaction.create({
      booking_id: booking._id,
      user_id: req.user._id,
      place_id,
      amount: finalAmount
    });

    res.status(201).json(booking);

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// GET /api/bookings/user
const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user_id: req.user._id })
      .populate('place_id', 'name location images price')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// GET /api/bookings/admin
const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('user_id', 'name email')
      .populate('place_id', 'name location price')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// PATCH /api/bookings/:id/approve
const approveBooking = async (req, res) => {
  try {
    const { action, admin_note } = req.body; // action: 'approve' | 'reject'
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    if (booking.status !== 'Pending')
      return res.status(400).json({ message: 'Booking already processed' });

    if (action === 'approve') {
      booking.status = 'Approved';
      booking.admin_note = admin_note || '';
      booking.tokens_rewarded = 10;
      await booking.save();
      await rewardTokens(booking);
    } else {
      booking.status = 'Rejected';
      booking.admin_note = admin_note || '';
      await booking.save();
      await revokeTokens(booking);
    }

    res.json(booking);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

module.exports = { createBooking, getUserBookings, getAllBookings, approveBooking };
