const express = require('express');
const router = express.Router();
const { getDashboardStats, getSalesReport, getAllUsers } = require('../controllers/admin.controller');
const { protect, adminOnly } = require('../middleware/auth.middleware');

router.use(protect, adminOnly);

router.get('/stats', getDashboardStats);
router.get('/sales-report', getSalesReport);
router.get('/users', getAllUsers);

module.exports = router;
