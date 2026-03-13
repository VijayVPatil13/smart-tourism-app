const User = require('../models/User');
const Transaction = require('../models/Transaction');

const TOKENS_PER_BOOKING = 10;

const rewardTokens = async (booking) => {
  try {
    // Update user token balance
    await User.findByIdAndUpdate(
      booking.user_id,
      { $inc: { token_balance: TOKENS_PER_BOOKING } }
    );

    // Update transaction record
    await Transaction.findOneAndUpdate(
      { booking_id: booking._id },
      { status: 'Approved', token_reward: TOKENS_PER_BOOKING }
    );

    console.log(`✅ Rewarded ${TOKENS_PER_BOOKING} tokens to user ${booking.user_id}`);
    return TOKENS_PER_BOOKING;
  } catch (error) {
    console.error('Token reward error:', error);
    throw error;
  }
};

const revokeTokens = async (booking) => {
  try {
    const transaction = await Transaction.findOne({ booking_id: booking._id });
    if (transaction && transaction.token_reward > 0) {
      await User.findByIdAndUpdate(
        booking.user_id,
        { $inc: { token_balance: -transaction.token_reward } }
      );
    }
    await Transaction.findOneAndUpdate(
      { booking_id: booking._id },
      { status: 'Rejected', token_reward: 0 }
    );
    return true;
  } catch (error) {
    console.error('Token revoke error:', error);
    throw error;
  }
};

module.exports = { rewardTokens, revokeTokens, TOKENS_PER_BOOKING };
