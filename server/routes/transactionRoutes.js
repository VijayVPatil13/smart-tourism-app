const express = require('express');
const router = express.Router();
const { getBalance, getTokenHistory, getAllTransactions, getAdminStats } = require('../controllers/transactionController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');

// Token routes
router.get('/tokens/balance', protect, getBalance);
router.get('/tokens/history', protect, getTokenHistory);

// Admin routes
router.get('/admin/transactions', protect, adminOnly, getAllTransactions);
router.get('/admin/stats', protect, adminOnly, getAdminStats);

module.exports = router;
