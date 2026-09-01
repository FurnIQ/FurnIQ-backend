// routers/adminRouter.js
const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/verifytoken');
const verifyAdmin = require('../middleware/verifyAdmin');
const { getPendingTopups, approveTopup, rejectTopup } = require('../controllers/adminController');

router.get('/pending-topups', verifyToken, verifyAdmin, getPendingTopups);
router.post('/approve-topup/:transactionId', verifyToken, verifyAdmin, approveTopup);
router.post('/reject-topup/:transactionId', verifyToken, verifyAdmin, rejectTopup);

module.exports = router;