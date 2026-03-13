require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/tourism', require('./routes/tourismRoutes'));
app.use('/api/bookings', require('./routes/bookingRoutes'));
app.use('/api/reviews', require('./routes/reviewRoutes'));
app.use('/api/environment', require('./routes/environmentRoutes'));
app.use('/api', require('./routes/transactionRoutes'));

app.get('/', (req, res) => res.json({ message: 'Smart Tourism Platform API v2.0' }));

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Server Error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  seedAdmin();
});

// Seed admin account if not exists
async function seedAdmin() {
  const User = require('./models/User');
  const bcrypt = require('bcryptjs');
  try {
    const admin = await User.findOne({ role: 'admin' });
    if (!admin) {
      const salt = await bcrypt.genSalt(10);
      const hash = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'Admin@1234', salt);
      await User.create({
        name: 'Admin',
        email: process.env.ADMIN_EMAIL || 'admin@tourism.com',
        password_hash: hash,
        role: 'admin',
      });
      console.log('✅ Admin account seeded');
    }
  } catch (e) { console.error('Seed error:', e.message); }
}
