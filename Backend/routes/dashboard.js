const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Slot = require('../models/Slot');
const Booking = require('../models/Booking');
const Session = require('../models/Session');
const { protect } = require('../middleware/auth');

// Admin Dashboard Stats
router.get('/admin', protect(['ADMIN']), async (req, res) => {
    try {
        const totalUsers = await User.countDocuments({ role: 'USER' });
        const totalStaff = await User.countDocuments({ role: 'STAFF' });
        const slotsCount = await Slot.countDocuments();
        const activeSessions = await Session.countDocuments({ status: 'Active' });
        const totalBookings = await Booking.countDocuments();

        const completedSessions = await Session.find({ status: 'Completed' });
        const revenue = completedSessions.reduce((acc, curr) => acc + (curr.fee || 0), 0);

        const completedBookings = await Booking.find({ status: 'Completed' });
        const bookingRevenue = completedBookings.reduce((acc, curr) => acc + (curr.totalCost || 0), 0);

        res.json({
            totalUsers,
            totalStaff,
            slotsCount,
            activeSessions,
            totalBookings,
            totalRevenue: revenue + bookingRevenue
        });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Staff Dashboard Stats
router.get('/staff', protect(['STAFF', 'ADMIN']), async (req, res) => {
    try {
        const activeSessions = await Session.countDocuments({ status: 'Active' });
        const todaySessions = await Session.countDocuments({
            status: 'Completed',
            checkOutTime: { $gte: new Date().setHours(0, 0, 0, 0) }
        });
        const availableSlots = await Slot.countDocuments({ isAvailable: true });

        res.json({
            activeSessions,
            todaySessions,
            availableSlots
        });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// User Dashboard Stats
router.get('/user', protect(), async (req, res) => {
    try {
        const activeBookings = await Booking.countDocuments({ user: req.user.id, status: 'Active' });
        const completedBookings = await Booking.countDocuments({ user: req.user.id, status: 'Completed' });

        res.json({
            activeBookings,
            completedBookings
        });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
