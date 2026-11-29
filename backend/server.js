const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const http = require("http");
const jwt = require("jsonwebtoken");
const { Server } = require("socket.io");

const authRoutes = require("./routes/authRoutes");
const orderRoutes = require("./routes/orderRoutes");
const staffAuthRoutes = require("./routes/staffAuthRoutes");

const app = express();
const server = http.createServer(app);

const allowedOrigin = "http://localhost:5173";

app.use(
  cors({
    origin: allowedOrigin,
  })
);

app.use(express.json());

const io = new Server(server, {
  cors: {
    origin: allowedOrigin,
    methods: ["GET", "POST"],
  },
});

// Make Socket.IO available inside Express routes.
app.set("io", io);

// Only authenticated staff can receive live order events.
io.use((socket, next) => {
  try {
    const token = socket.handshake.auth?.token;

    if (!token) {
      return next(new Error("Authentication required."));
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (
      decoded.accountType !== "staff" ||
      !["admin", "chef"].includes(decoded.role)
    ) {
      return next(new Error("Staff access only."));
    }

    socket.staff = {
      id: decoded.id,
      role: decoded.role,
    };

    next();
  } catch (error) {
    next(new Error("Invalid or expired staff token."));
  }
});

io.on("connection", (socket) => {
  socket.join("staff");

  console.log(`Staff connected: ${socket.staff.role}`);

  socket.on("disconnect", () => {
    console.log("Staff disconnected.");
  });
});

// Test route
app.get("/", (req, res) => {
  res.send("QuickBite Backend is running!");
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/staff-auth", staffAuthRoutes);

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully!");

    server.listen(PORT, () => {
      console.log(`QuickBite server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
  });