const express = require('express');
const router = express.Router();
const Pricing = require('../models/Pricing');
const { protect } = require('../middleware/auth');

// Get all pricing rules
router.get('/', protect(), async (req, res) => {
    try {
        const rules = await Pricing.find();
        res.json(rules);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Create or update pricing rule (Admin)
router.post('/', protect(['ADMIN']), async (req, res) => {
    try {
        const { type, baseRate, multiplier } = req.body;
        let pricing = await Pricing.findOne({ type });

        if (pricing) {
            pricing.baseRate = baseRate;
            pricing.multiplier = multiplier;
            await pricing.save();
        } else {
            pricing = await Pricing.create({ type, baseRate, multiplier });
        }

        res.status(200).json(pricing);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Delete pricing rule (Admin)
router.delete('/:id', protect(['ADMIN']), async (req, res) => {
    try {
        await Pricing.findByIdAndDelete(req.params.id);
        res.json({ message: 'Pricing rule deleted' });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
