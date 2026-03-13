const Transaction = require('../models/Transaction');
const User = require('../models/User');

// GET /api/tokens/balance
const getBalance = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('token_balance name');
    res.json({ balance: user.token_balance, name: user.name });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// GET /api/tokens/history
const getTokenHistory = async (req, res) => {
  try {
    const transactions = await Transaction.find({ user_id: req.user._id })
      .populate('place_id', 'name location')
      .sort({ createdAt: -1 });
    res.json(transactions);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// GET /api/admin/transactions
const getAllTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find()
      .populate('user_id', 'name email')
      .populate('place_id', 'name')
      .populate('booking_id', 'status travel_date')
      .sort({ createdAt: -1 });
    res.json(transactions);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// GET /api/admin/stats
const getAdminStats = async (req, res) => {
  try {
    const User = require('../models/User');
    const Booking = require('../models/Booking');
    const TourismPlace = require('../models/TourismPlace');
    const Review = require('../models/Review');

    const [users, bookings, places, reviews, transactions] = await Promise.all([
      User.countDocuments({ role: 'user' }),
      Booking.countDocuments(),
      TourismPlace.countDocuments({ isActive: true }),
      Review.countDocuments(),
      Transaction.aggregate([{ $group: { _id: null, totalTokens: { $sum: '$token_reward' } } }]),
    ]);

    const pendingBookings = await Booking.countDocuments({ status: 'Pending' });
    const approvedBookings = await Booking.countDocuments({ status: 'Approved' });

    res.json({
      totalUsers: users,
      totalBookings: bookings,
      pendingBookings,
      approvedBookings,
      totalPlaces: places,
      totalReviews: reviews,
      totalTokensIssued: transactions[0]?.totalTokens || 0,
    });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

module.exports = { getBalance, getTokenHistory, getAllTransactions, getAdminStats };
