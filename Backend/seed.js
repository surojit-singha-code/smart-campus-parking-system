require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Slot = require('./models/Slot');
const Pricing = require('./models/Pricing');

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to DB...');

        // Clear existing data
        await User.deleteMany();
        await Slot.deleteMany();
        await Pricing.deleteMany();

        // Create Admin
        const salt = await bcrypt.genSalt(10);
        const adminPassword = await bcrypt.hash('admin123', salt);
        await User.create({ name: 'Super Admin', email: 'admin@parking.com', password: adminPassword, role: 'ADMIN' });

        // Create Staff
        const staffPassword = await bcrypt.hash('staff123', salt);
        await User.create({ name: 'Staff User', email: 'staff@parking.com', password: staffPassword, role: 'STAFF' });

        // Create User
        const userPassword = await bcrypt.hash('user123', salt);
        await User.create({ name: 'Normal User', email: 'user@parking.com', password: userPassword, role: 'USER' });

        // Create Pricing Rules
        await Pricing.create({ type: '2W', baseRate: 20, multiplier: 1 });
        await Pricing.create({ type: '4W', baseRate: 50, multiplier: 1 });

        // Create Initial Slots
        const slots = [
            { number: 'A1', type: '2W', hourlyRate: 20 },
            { number: 'A2', type: '2W', hourlyRate: 20 },
            { number: 'B1', type: '4W', hourlyRate: 50 },
            { number: 'B2', type: '4W', hourlyRate: 50 },
        ];
        await Slot.insertMany(slots);

        console.log('Database Seeded!');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

seedDB();
