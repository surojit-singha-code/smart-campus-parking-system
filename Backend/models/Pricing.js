const mongoose = require('mongoose');

// Single document configuration
const PricingSchema = new mongoose.Schema({
    type: { type: String, enum: ['2W', '4W'], required: true, unique: true },
    baseRate: { type: Number, required: true },
    multiplier: { type: Number, required: true, default: 1 },
});

module.exports = mongoose.model('Pricing', PricingSchema);
