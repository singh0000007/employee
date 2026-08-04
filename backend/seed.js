// Run with: npm run seed
// Creates a default admin user so you can log in right away.
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const User = require("./models/User");

dotenv.config();
connectDB();

const seedAdmin = async () => {
  try {
    const existing = await User.findOne({ email: "admin@company.com" });
    if (existing) {
      console.log("Admin user already exists. Email: admin@company.com");
      process.exit();
    }

    await User.create({
      name: "Admin",
      email: "admin@company.com",
      password: "admin123",
      role: "admin",
    });

    console.log("Default admin created:");
    console.log("  email: admin@company.com");
    console.log("  password: admin123");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedAdmin();
