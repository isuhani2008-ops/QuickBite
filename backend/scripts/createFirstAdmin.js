require("dotenv").config();
const dns = require("dns");

dns.setServers(["1.1.1.1", "8.8.8.8"]);
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Staff = require("../models/Staff");

const createFirstAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const {
      STAFF_ADMIN_NAME,
      STAFF_ADMIN_ID,
      STAFF_ADMIN_EMAIL,
      STAFF_ADMIN_PASSWORD,
    } = process.env;

    if (
      !STAFF_ADMIN_NAME ||
      !STAFF_ADMIN_ID ||
      !STAFF_ADMIN_EMAIL ||
      !STAFF_ADMIN_PASSWORD
    ) {
      throw new Error("Missing first-admin environment variables.");
    }

    const existingAdmin = await Staff.findOne({ role: "admin" });

    if (existingAdmin) {
      console.log("An admin account already exists. No account was changed.");
      return;
    }

    const staffId = STAFF_ADMIN_ID.trim().toUpperCase();
    const email = STAFF_ADMIN_EMAIL.trim().toLowerCase();

    const duplicate = await Staff.findOne({
      $or: [{ staffId }, { email }],
    });

    if (duplicate) {
      throw new Error("That staff ID or email is already in use.");
    }

    const password = await bcrypt.hash(STAFF_ADMIN_PASSWORD, 10);

    await Staff.create({
      name: STAFF_ADMIN_NAME.trim(),
      staffId,
      email,
      password,
      role: "admin",
    });

    console.log("First Admin account created successfully.");
  } catch (error) {
    console.error("Admin setup failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

createFirstAdmin();