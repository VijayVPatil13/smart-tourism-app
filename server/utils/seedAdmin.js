const bcrypt = require("bcryptjs");
const User = require("../models/User");

async function seedAdmin() {
  const admin = await User.findOne({ role: "admin" });

  if (!admin) {
    const hashed = await bcrypt.hash("Admin@1234", 10);

    await User.create({
      name: "Admin",
      email: "admin@tourism.com",
      password_hash: hashed,
      role: "admin"
    });

    console.log("Admin created");
  }
}

module.exports = seedAdmin;