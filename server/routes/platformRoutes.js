const express = require('express');
const router = express.Router();
const { connectPlatform, syncPlatform, getPlatformStats, disconnectPlatform } = require('../controllers/platformController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.post('/connect', connectPlatform);
router.post('/sync/:platform', syncPlatform);
router.get('/stats', getPlatformStats);
router.delete('/:platform', disconnectPlatform);

module.exports = router;
