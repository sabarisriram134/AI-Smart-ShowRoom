const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../src/Models/UserModel');
const bcrypt = require('bcryptjs');

dotenv.config();

const reset = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to DB');

        const users = [
            { email: 'admin@smartshowroom.com', password: 'admin123' },
            { email: 'customer@smartshowroom.com', password: 'customer123' }
        ];

        for (const u of users) {
            const user = await User.findOne({ email: u.email });
            if (user) {
                // Manually hash to be sure (or let pre-save handle it).
                // Let's let pre-save handle it by setting field unmodified? 
                // No, just set password and save.
                user.password = u.password;
                await user.save();
                console.log(`Reset password for ${u.email}`);
            } else {
                console.log(`User not found: ${u.email}`);
            }
        }

        process.exit();
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
};

reset();
