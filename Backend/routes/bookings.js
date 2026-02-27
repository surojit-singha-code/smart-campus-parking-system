const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Slot = require('../models/Slot');
const { protect } = require('../middleware/auth');

// Get user's bookings
router.get('/myBookings', protect(), async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user.id }).populate('slot');
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Get all bookings (Admin/Staff)
router.get('/', protect(['ADMIN', 'STAFF']), async (req, res) => {
    try {
        const bookings = await Booking.find().populate('user', 'name email').populate('slot');
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Create a booking
router.post('/', protect(), async (req, res) => {
    try {
        const { slotId, vehicleNumber, startTime, endTime } = req.body;

        const slot = await Slot.findById(slotId);
        if (!slot || !slot.isAvailable) {
            return res.status(400).json({ message: 'Slot not available' });
        }

        const hours = Math.abs(new Date(endTime) - new Date(startTime)) / 36e5;
        const totalCost = hours * slot.hourlyRate;

        const booking = await Booking.create({
            user: req.user.id,
            slot: slotId,
            vehicleNumber,
            startTime,
            endTime,
            totalCost
        });

        res.status(201).json(booking);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Update Booking Status
router.put('/:id/status', protect(['ADMIN', 'STAFF']), async (req, res) => {
    try {
        const booking = await Booking.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true }
        );
        res.json(booking);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
