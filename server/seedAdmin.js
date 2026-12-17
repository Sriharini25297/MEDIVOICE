require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/userModel.js');

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const email = process.env.ADMIN_EMAIL.toLowerCase();
    const hashed = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);

    const existing = await User.findOne({ email }); // await is required

    if (existing) {
      existing.role = 'admin';
      existing.password = hashed;
      existing.isActive = true;
      existing.mustChangePassword = false;
      await existing.save();
      console.log('Existing user updated to admin');
    } else {
      await User.create({
        name: 'Admin',
        email,
        password: hashed,
        role: 'admin',
      });
      console.log('Admin created');
    }

    console.log('Database:', mongoose.connection.name);
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exit(1);
  }
};

seedAdmin();