const mongoose = require('mongoose');

const SlotSchema = new mongoose.Schema({
    number: { type: String, required: true, unique: true },
    type: { type: String, enum: ['2W', '4W'], required: true },
    isAvailable: { type: Boolean, default: true },
    hourlyRate: { type: Number, required: true }, // Base hourly rate
});

module.exports = mongoose.model('Slot', SlotSchema);
