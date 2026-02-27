const mongoose = require('mongoose');

const SessionSchema = new mongoose.Schema({
    vehicleNumber: { type: String, required: true },
    slot: { type: mongoose.Schema.Types.ObjectId, ref: 'Slot', required: true },
    staffCheckIn: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // Staff ID
    checkInTime: { type: Date, default: Date.now },
    staffCheckOut: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    checkOutTime: { type: Date },
    status: { type: String, enum: ['Active', 'Completed'], default: 'Active' },
    fee: { type: Number },
});

module.exports = mongoose.model('Session', SessionSchema);
