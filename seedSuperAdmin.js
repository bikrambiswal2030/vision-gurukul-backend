const bcrypt = require("bcryptjs");
require("dotenv").config();

const connectDB = require("./config/db");
const User = require("./models/User");

connectDB();

const seedAdmin = async () => {
  try {
    const existingAdmin = await User.findOne({
      email: "admin@visiongurukul.com",
    });

    if (existingAdmin) {
      console.log("Super Admin already exists");
      process.exit();
    }

    const hashedPassword = await bcrypt.hash(
      "Admin@123",
      10
    );

    await User.create({
      name: "Super Admin",
      email: "admin@visiongurukul.com",
      password: hashedPassword,
      role: "super_admin",

      permissions: {
        dashboard: true,
        courses: true,
        admissions: true,
        contacts: true,
        gallery: true,
        testimonials: true,
        settings: true,
      },
    });

    console.log("Super Admin Created Successfully");
    process.exit();
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

seedAdmin();