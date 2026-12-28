const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const Doctor = require('../models/doctorModel.js');
const User = require('../models/userModel.js');

// POST /api/admin/doctors
// POST /api/admin/doctors
const createDoctor = async (req, res) => {
  try {
    const { name, email, phone, specialty, roomNumber, experience } = req.body;

    if (!name || !email || !specialty || !roomNumber) {
      return res.status(400).json({ message: 'Name, email, specialty and room are required' });
    }

    const room = String(roomNumber).trim().toUpperCase();
    if (!room) {
  return res.status(400).json({ message: 'Room number cannot be empty' });
}
    // 1. email must be new
    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) {
      return res.status(409).json({ message: 'User already registered' });
    }

    // 2. room must be free (checked BEFORE creating the user)
    const roomTaken = await Doctor.findOne({ roomNumber: room }).populate('userId', 'name');
    if (roomTaken) {
      return res.status(409).json({
        message: `Room ${room} is already assigned to ${roomTaken.userId?.name || 'another doctor'}`,
      });
    }

    const tempPassword = crypto.randomBytes(4).toString('hex');

    const user = await User.create({
      name,
      email,
      phone,
      password: await bcrypt.hash(tempPassword, 10),
      role: 'doctor',
      mustChangePassword: true,
    });

    try {
      const doctor = await Doctor.create({
        userId: user._id,
        specialty,
        roomNumber: room,
        experience,
      });
      return res.status(201).json({ doctor, tempPassword });
    } catch (err) {
      await User.findByIdAndDelete(user._id); // undo, so no half-created doctor
      throw err;
    }
  } catch (err) {
    // safety net: two requests for the same room at the same moment
    if (err.code === 11000 && err.keyPattern?.roomNumber) {
      return res.status(409).json({ message: 'That room is already assigned to another doctor' });
    }
    console.error('Create doctor error:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};
// POST /api/admin/pharmacists
const createPharmacist = async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: 'Name and email are required' });
    }

    const exists = await User.findOne({ email: email.toLowerCase() });   // object + await
    if (exists) {
      return res.status(409).json({ message: 'The user already exists' });
    }

    const tempPassword = crypto.randomBytes(4).toString('hex');

    const user = await User.create({                                     // await added
      name,
      email,
      phone,
      password: await bcrypt.hash(tempPassword, 10),                     // await added
      role: 'pharmacist',
      mustChangePassword: true,
    });

    res.status(201).json({
      message: 'The pharmacist is created successfully',
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
      tempPassword,
    });
  } catch (err) {
    console.error('Create pharmacist error:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// GET /api/admin/doctors
const listDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find().populate('userId', 'name email phone isActive');
    res.json({ doctors });
  } catch (err) {
    console.error('List doctors error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/admin/pharmacists
const listPharmacists = async (req, res) => {
  try {
    const pharmacists = await User.find({ role: 'pharmacist' });
    res.json({ pharmacists });
  } catch (err) {
    console.error('List pharmacists error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { createDoctor, createPharmacist, listDoctors, listPharmacists };