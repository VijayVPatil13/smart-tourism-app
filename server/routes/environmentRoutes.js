const express = require('express');
const router = express.Router();
const { getAllEnvironmentData, getPlaceEnvironment, addEnvironmentData } = require('../controllers/environmentController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');

router.get('/', getAllEnvironmentData);
router.get('/:place_id', getPlaceEnvironment);
router.post('/', protect, adminOnly, addEnvironmentData);

module.exports = router;
