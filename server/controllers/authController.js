const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel.js');

// POST /api/auth/register  (patients only)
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

    // role is fixed here and never read from req.body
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
    console.error('Register error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// POST /api/auth/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');

    // same message for wrong email and wrong password
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    if (!user.isActive) {
      return res.status(403).json({ message: 'Account disabled. Contact admin.' });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        mustChangePassword: user.mustChangePassword,
      },
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/auth/me  (needs a valid token)
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user || !user.isActive) {
      return res.status(401).json({ message: 'User does not exist or is disabled' });
    }

    res.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        age: user.age,
        role: user.role,
        mustChangePassword: user.mustChangePassword,
      },
    });
  } catch (err) {
    console.error('GetMe error:', err);
    res.status(500).json({ message: 'Server error while trying to get the user' });
  }
};

const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;

        // Validate input
        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                message: "Both current and new passwords are required"
            });
        }

        if (newPassword.length < 8) {
            return res.status(400).json({
                message: "Password must contain at least 8 characters"
            });
        }

        if (newPassword === currentPassword) {
            return res.status(400).json({
                message: "New password must not be the same as the old password"
            });
        }

        // Find user and retrieve password field
        const user = await User.findById(req.user.id).select('+password');

        if (!user || !user.isActive) {
            return res.status(401).json({
                message: "The user does not exist or is deactivated"
            });
        }

        // Verify current password
        const match = await bcrypt.compare(
            currentPassword,
            user.password
        );

        if (!match) {
            return res.status(401).json({
                message: "Current password is incorrect"
            });
        }

        // Hash and update new password
        user.password = await bcrypt.hash(newPassword, 10);

        user.mustChangePassword = false;

        // Save changes to MongoDB
        await user.save();

        return res.status(200).json({
            message: "Password changed successfully"
        });

    } catch (err) {
        console.log(`An error occurred: ${err}`);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

module.exports = { register, login, getMe,changePassword };