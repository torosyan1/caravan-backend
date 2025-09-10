const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const { authenticateToken, requireAdmin } = require('../middleware/authMiddleware');

// User routes (authenticated users only)
router.post('/', authenticateToken, bookingController.createBooking);
router.get('/user', authenticateToken, bookingController.getUserBookings);
router.get('/:id', authenticateToken, bookingController.getBookingById);
router.put('/:id', authenticateToken, bookingController.updateBooking);
router.delete('/:id', authenticateToken, bookingController.deleteBooking);

// Admin only routes
router.get('/', authenticateToken, requireAdmin, bookingController.getAllBookings);

module.exports = router;