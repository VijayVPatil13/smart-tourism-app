require('dotenv').config();
const mongoose = require('mongoose');

const connectDB = async () => {
  await mongoose.connect(
    process.env.MONGO_URI || 'mongodb://localhost:27017/stc-tourism'
  );
  console.log('MongoDB connected');
};

const seedData = async () => {
  await connectDB();

  const User = require('./models/User');
  const TourismPlace = require('./models/TourismPlace');
  const EnvironmentData = require('./models/EnvironmentData');

  console.log("Clearing old tourism data...");

  await Promise.all([
    User.deleteMany({ role: 'user' }),
    TourismPlace.deleteMany(),
    EnvironmentData.deleteMany(),
  ]);

  // ----------------------------
  // Create admin if not exists
  // ----------------------------

  let admin = await User.findOne({ email: 'admin@tourism.com' });

  if (!admin) {
    admin = await User.create({
      name: 'Admin',
      email: 'admin@tourism.com',
      password_hash: 'Admin@1234', // plain password
      role: 'admin',
    });

    console.log("✅ Admin created");
  } else {
    console.log("ℹ️ Admin already exists");
  }

  // ----------------------------
  // Seed sample user
  // ----------------------------

  const sampleUser = await User.create({
    name: 'Priya Sharma',
    email: 'priya@example.com',
    password_hash: 'user1234', // plain password
    phone: '+91 9876543210',
    token_balance: 20,
  });

  console.log("✅ Sample user created");

  // ----------------------------
  // Seed tourism places
  // ----------------------------

  const places = await TourismPlace.insertMany([
    {
      name: 'Goa Beach Paradise',
      location: { city: 'Panaji', state: 'Goa' },
      description: 'Crystal clear waters and vibrant nightlife.',
      images: [
        'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
      ],
      category: 'Beach',
      environment_status: 'Good',
      price: 3500,
      rating: 4.5,
      totalReviews: 2,
    },
    {
      name: 'Himalayan Valley Trek',
      location: { city: 'Manali', state: 'Himachal Pradesh' },
      description: 'Experience majestic Himalayan mountains.',
      images: [
        'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
      ],
      category: 'Mountain',
      environment_status: 'Excellent',
      price: 5500,
      rating: 4.8,
      totalReviews: 1,
    },
  ]);

  console.log("✅ Tourism places inserted");

  const envRecords = [
    {
      place_id: places[0]._id,
      aqi: 42,
      temperature: 32,
      humidity: 78,
      co2_level: 410,
      noise_level: 58,
      crowd_density: 'High',
      status: 'Good',
    },
    {
      place_id: places[1]._id,
      aqi: 18,
      temperature: 12,
      humidity: 45,
      co2_level: 380,
      noise_level: 28,
      crowd_density: 'Low',
      status: 'Excellent',
    },
  ];

  await EnvironmentData.insertMany(envRecords);

  console.log("✅ Environment data inserted");

  console.log("\n==============================");
  console.log("Seed completed successfully");
  console.log("==============================");
  console.log("Admin Login:");
  console.log("Email: admin@tourism.com");
  console.log("Password: Admin@1234");

  console.log("\nUser Login:");
  console.log("Email: priya@example.com");
  console.log("Password: user1234");

  process.exit();
};

seedData().catch((err) => {
  console.error(err);
  process.exit(1);
});