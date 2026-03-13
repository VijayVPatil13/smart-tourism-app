const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

// POST /api/auth/signup
const signup = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: 'Name, email and password are required' });

    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Email already registered' });

    const user = await User.create({ name, email, password_hash: password, phone });
    res.status(201).json({
      _id: user._id, name: user.name, email: user.email,
      role: user.role, token_balance: user.token_balance,
      token: generateToken(user._id),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/auth/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password)))
      return res.status(401).json({ message: 'Invalid email or password' });
    if (user.role === 'admin')
      return res.status(403).json({ message: 'Use admin login endpoint' });

    res.json({
      _id: user._id, name: user.name, email: user.email,
      role: user.role, token_balance: user.token_balance,
      token: generateToken(user._id),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/auth/admin-login
// POST /api/auth/admin-login
const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log("ADMIN LOGIN ATTEMPT");
    console.log("Email:", email);
    console.log("Password:", password);

    const user = await User.findOne({ email, role: 'admin' });

    console.log("User found:", user);

    if (!user) {
      return res.status(401).json({ message: 'Admin not found' });
    }

    const match = await user.matchPassword(password);
    console.log("Password match:", match);

    if (!match) {
      return res.status(401).json({ message: 'Invalid admin credentials' });
    }

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};
// GET /api/auth/me
const getMe = async (req, res) => {
  const user = await User.findById(req.user._id).select('-password_hash');
  res.json(user);
};

module.exports = { signup, login, adminLogin, getMe };
