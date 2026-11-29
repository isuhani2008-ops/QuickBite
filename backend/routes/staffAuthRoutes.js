const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const Staff = require("../models/Staff");
const {
  protect,
  allowRoles,
  requireStaff,
} = require("../middleware/authMiddleware");

const router = express.Router();

// CREATE A STAFF ACCOUNT — PUBLIC SIGNUP, CHEF ROLE ONLY
router.post("/signup", async (req, res) => {
  try {
    const { name, staffId, email, password } = req.body;

    if (!name?.trim() || !staffId?.trim() || !email?.trim() || !password) {
      return res.status(400).json({
        message: "Please enter your name, staff ID, email and password.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must be at least 8 characters.",
      });
    }

    const normalizedStaffId = staffId.trim().toUpperCase();
    const normalizedEmail = email.trim().toLowerCase();

    const existingStaff = await Staff.findOne({
      $or: [
        { staffId: normalizedStaffId },
        { email: normalizedEmail },
      ],
    });

    if (existingStaff) {
      return res.status(409).json({
        message: "That staff ID or email is already registered.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newStaff = await Staff.create({
      name: name.trim(),
      staffId: normalizedStaffId,
      email: normalizedEmail,
      password: hashedPassword,
      role: "chef", // Public signup cannot create Admin accounts.
    });

    return res.status(201).json({
      message: "Staff account created successfully. You can now log in.",
      staff: {
        id: newStaff._id,
        name: newStaff.name,
        staffId: newStaff.staffId,
        email: newStaff.email,
        role: newStaff.role,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "That staff ID or email is already registered.",
      });
    }

    console.error("Staff signup error:", error);
    return res.status(500).json({
      message: "Unable to create staff account.",
    });
  }
});

// STAFF LOGIN
router.post("/login", async (req, res) => {
  try {
    const { name, staffId, email, password } = req.body;

    if (!name?.trim() || !staffId?.trim() || !email?.trim() || !password) {
      return res.status(400).json({
        message: "Please enter all four login fields.",
      });
    }

    const staff = await Staff.findOne({
      staffId: staffId.trim().toUpperCase(),
      email: email.trim().toLowerCase(),
    });

    if (
      !staff ||
      staff.name.trim().toLowerCase() !== name.trim().toLowerCase()
    ) {
      return res.status(401).json({
        message: "Staff details are incorrect.",
      });
    }

    const passwordMatches = await bcrypt.compare(password, staff.password);

    if (!passwordMatches) {
      return res.status(401).json({
        message: "Invalid login credentials.",
      });
    }

    const token = jwt.sign(
      {
        id: staff._id,
        role: staff.role,
        accountType: "staff",
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.status(200).json({
      message: "Staff login successful.",
      token,
      staff: {
        id: staff._id,
        name: staff.name,
        staffId: staff.staffId,
        email: staff.email,
        role: staff.role,
      },
    });
  } catch (error) {
    console.error("Staff login error:", error);
    return res.status(500).json({
      message: "Unable to log in.",
    });
  }
});

// CREATE STAFF ACCOUNT — EXISTING ADMINS ONLY
router.post(
  "/create",
  protect,
  requireStaff,
  allowRoles("admin"),
  async (req, res) => {
    try {
      const { name, staffId, email, password, role } = req.body;

      if (!name?.trim() || !staffId?.trim() || !email?.trim() || !password || !role) {
        return res.status(400).json({
          message: "Please provide all staff details.",
        });
      }

      if (!["admin", "chef"].includes(role)) {
        return res.status(400).json({
          message: "Role must be admin or chef.",
        });
      }

      if (password.length < 8) {
        return res.status(400).json({
          message: "Password must be at least 8 characters.",
        });
      }

      const normalizedStaffId = staffId.trim().toUpperCase();
      const normalizedEmail = email.trim().toLowerCase();

      const existingStaff = await Staff.findOne({
        $or: [
          { staffId: normalizedStaffId },
          { email: normalizedEmail },
        ],
      });

      if (existingStaff) {
        return res.status(409).json({
          message: "A staff account with that ID or email already exists.",
        });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const newStaff = await Staff.create({
        name: name.trim(),
        staffId: normalizedStaffId,
        email: normalizedEmail,
        password: hashedPassword,
        role,
      });

      return res.status(201).json({
        message: "Staff account created successfully.",
        staff: {
          id: newStaff._id,
          name: newStaff.name,
          staffId: newStaff.staffId,
          email: newStaff.email,
          role: newStaff.role,
        },
      });
    } catch (error) {
      if (error.code === 11000) {
        return res.status(409).json({
          message: "That staff ID or email is already in use.",
        });
      }

      console.error("Create staff error:", error);
      return res.status(500).json({
        message: "Unable to create staff account.",
      });
    }
  }
);

// GET LOGGED-IN STAFF PROFILE
router.get("/profile", protect, requireStaff, async (req, res) => {
  try {
    const staff = await Staff.findById(req.user.id).select("-password");

    if (!staff) {
      return res.status(404).json({
        message: "Staff account not found.",
      });
    }

    return res.json({ staff });
  } catch (error) {
    console.error("Staff profile error:", error);
    return res.status(500).json({
      message: "Unable to load staff profile.",
    });
  }
});

module.exports = router;