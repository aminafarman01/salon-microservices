const express = require('express');
const router = express.Router();

const { register, login } = require('../controllers/userController');
const { services } = require('../controllers/serviceController');
const { checkAvailability, createBooking, getUserBooking, cancelBooking } = require('../controllers/bookingController');
const { getAllBookings, updateBookingStatus } = require('../controllers/adminController');
const verifyToken = require('../middleware/authMiddleware');

router.post('/register', register);
router.post('/login', login);
router.get('/service', services);
router.post('/create-booking', verifyToken, createBooking);
router.get('/bookings/:userId', verifyToken, getUserBooking);
router.put('/cancel-booking/:bookingId', verifyToken, cancelBooking);
router.get('/availability', checkAvailability);
router.get('/admin/all-bookings', verifyToken, getAllBookings); 
router.put('/admin/update-status/:id', verifyToken, updateBookingStatus);

module.exports = router;