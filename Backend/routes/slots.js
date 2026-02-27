const express = require('express');
const router = express.Router();
const Slot = require('../models/Slot');
const { protect } = require('../middleware/auth');

// Get all slots
router.get('/', protect(), async (req, res) => {
    try {
        const slots = await Slot.find();
        res.json(slots);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Add Slot (Admin only)
router.post('/', protect(['ADMIN']), async (req, res) => {
    try {
        const slot = await Slot.create(req.body);
        res.status(201).json(slot);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Update Slot (Admin only)
router.put('/:id', protect(['ADMIN']), async (req, res) => {
    try {
        const slot = await Slot.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(slot);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Delete Slot (Admin only)
router.delete('/:id', protect(['ADMIN']), async (req, res) => {
    try {
        await Slot.findByIdAndDelete(req.params.id);
        res.json({ message: 'Slot removed' });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
