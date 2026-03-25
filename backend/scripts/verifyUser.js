const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../src/Models/UserModel');

dotenv.config();

const verify = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to DB');

        const emails = ['admin@smartshowroom.com', 'customer@smartshowroom.com'];
        const passwords = ['admin123', 'customer123'];

        for (let i = 0; i < emails.length; i++) {
            const email = emails[i];
            const password = passwords[i];
            console.log(`Checking ${email}...`);
            const user = await User.findOne({ email }).select('+password');
            if (!user) {
                console.log(`User not found: ${email}`);
                continue;
            }
            console.log(`User found: ${user.name} (${user.role})`);
            console.log(`Password Hash: ${user.password ? 'Present' : 'Missing'}`);

            const isMatch = await user.comparePassword(password);
            console.log(`Password '${password}' match: ${isMatch}`);
        }

        process.exit();
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
};

verify();
