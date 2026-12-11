const bcrypt = require('bcryptjs');
const User = require('../models/userModel.js');

const register = async (req, res) => {
  try {
    const { name, email, phone, age, gender, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Enter all the credentials correctly' });
    }
    if (password.length < 8) {
      return res.status(400).json({ message: 'The password must be at least 8 characters' });
    }

    const exist = await User.findOne({ email: email.toLowerCase() });
    if (exist) {
      return res.status(409).json({ message: 'The email is already registered' });
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      phone,
      age,
      gender,
      password: hashed,
      role: 'patient',
    });

    res.status(201).json({
      message: 'user created successfully',
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    console.error('Register error:', err);          // show the real error in the terminal
    res.status(500).json({ message: 'Server error' }); // reply, don't kill the server
  }
};

module.exports = { register };