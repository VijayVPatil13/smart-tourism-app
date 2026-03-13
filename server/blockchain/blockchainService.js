const crypto = require('crypto');

// Simulated blockchain ledger (in-memory + persistent via MongoDB hash storage)
let blockNumber = 1000;

/**
 * Generate a simulated blockchain transaction hash for a review.
 * In production, this would call a real Ethereum smart contract.
 */
const submitReviewToBlockchain = async (reviewData) => {
  const payload = JSON.stringify({
    user_id: reviewData.user_id,
    place_id: reviewData.place_id,
    rating: reviewData.rating,
    comment: reviewData.comment,
    timestamp: Date.now(),
    nonce: Math.random().toString(36).substring(2),
  });

  // Simulate mining delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  // Generate deterministic hash from payload
  const hash = '0x' + crypto.createHash('sha256').update(payload).digest('hex');
  blockNumber += Math.floor(Math.random() * 3) + 1;

  return {
    tx_hash: hash,
    block_number: blockNumber,
    gas_used: Math.floor(Math.random() * 50000) + 21000,
    confirmed: true,
  };
};

/**
 * Verify a blockchain transaction hash.
 */
const verifyTransaction = (txHash) => {
  return txHash && txHash.startsWith('0x') && txHash.length === 66;
};

module.exports = { submitReviewToBlockchain, verifyTransaction, blockNumber };
