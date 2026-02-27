const express = require('express');
const router = express.Router();
const Session = require('../models/Session');
const Slot = require('../models/Slot');
const { protect } = require('../middleware/auth');

// Get active sessions
router.get('/active', protect(['STAFF', 'ADMIN']), async (req, res) => {
    try {
        const sessions = await Session.find({ status: 'Active' }).populate('slot').populate('staffCheckIn', 'name');
        res.json(sessions);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Get all sessions (Admin)
router.get('/', protect(['ADMIN']), async (req, res) => {
    try {
        const sessions = await Session.find().populate('slot').populate('staffCheckIn', 'name').populate('staffCheckOut', 'name');
        res.json(sessions);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Check-In Vehicle
router.post('/checkin', protect(['STAFF', 'ADMIN']), async (req, res) => {
    try {
        const { vehicleNumber, slotId } = req.body;

        const slot = await Slot.findById(slotId);
        if (!slot) return res.status(404).json({ message: 'Slot not found' });
        if (!slot.isAvailable) return res.status(400).json({ message: 'Slot is occupied' });

        const session = await Session.create({
            vehicleNumber,
            slot: slotId,
            staffCheckIn: req.user.id
        });

        // Mark slot as unavailable
        slot.isAvailable = false;
        await slot.save();

        res.status(201).json(session);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Check-Out Vehicle
router.post('/checkout/:id', protect(['STAFF', 'ADMIN']), async (req, res) => {
    try {
        const session = await Session.findById(req.params.id).populate('slot');
        if (!session || session.status === 'Completed') {
            return res.status(400).json({ message: 'Invalid or already completed session' });
        }

        const checkOutTime = new Date();
        const hours = Math.ceil(Math.abs(checkOutTime - new Date(session.checkInTime)) / 36e5);
        const fee = hours * session.slot.hourlyRate; // Basic fee calculation

        session.checkOutTime = checkOutTime;
        session.staffCheckOut = req.user.id;
        session.status = 'Completed';
        session.fee = fee;
        await session.save();

        // Mark slot as available again
        const slot = await Slot.findById(session.slot._id);
        slot.isAvailable = true;
        await slot.save();

        res.json(session);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
