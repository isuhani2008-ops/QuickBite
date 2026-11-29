
require("dotenv").config();

const dns = require("dns");
dns.setServers(["1.1.1.1", "8.8.8.8"]);

const mongoose = require("mongoose");
const Staff = require("../models/Staff");

async function checkStaff() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const staff = await Staff.find(
      {},
      { name: 1, staffId: 1, email: 1, role: 1 }
    );

    console.log("Staff accounts found:", staff.length);
    console.log(staff);

  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

checkStaff();
