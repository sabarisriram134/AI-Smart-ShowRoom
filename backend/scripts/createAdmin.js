const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../src/Models/UserModel'); // Adjust path as needed

// Load env vars from backend root
dotenv.config({ path: '../.env' });

const createAdmin = async () => {
    try {
        // Connect to MongoDB
        console.log('Connecting to MongoDB...');
        const uri = process.env.MONGODB_URI;
        console.log(`URI: ${uri ? uri.substring(0, 15) + '...' : 'undefined'}`);

        await mongoose.connect(uri, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('MongoDB Connected.');

        const adminEmail = process.env.ADMIN_EMAIL || 'admin@smartshowroom.com';
        const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';

        // Check if user exists
        let user = await User.findOne({ email: adminEmail });

        if (user) {
            console.log('User already exists. Updating role to Admin...');
            user.role = 'admin';
            if (process.env.ADMIN_PASSWORD) {
                user.password = adminPassword;
                console.log('Updating admin password...');
            }
            await user.save();
            console.log('User role updated to Admin.');
        } else {
            console.log('Creating new Admin user...');
            user = new User({
                name: 'System Admin',
                email: adminEmail,
                password: adminPassword, // Will be hashed by pre-save hook
                role: 'admin',
                phone: '9999999999'
            });
            await user.save();
            console.log('Admin user created successfully.');
        }

        console.log('credentials:');
        console.log(`Email: ${adminEmail}`);
        console.log(`Password: ${adminPassword}`);

        process.exit(0);
    } catch (error) {
        console.error('Error creating admin:', error);
        process.exit(1);
    }
};

createAdmin();
