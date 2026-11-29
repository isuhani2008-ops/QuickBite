
const express = require("express");
const Order = require("../models/Order");
const menu = require("../data/menu");

const {
  protect,
  allowRoles,
} = require("../middleware/authMiddleware");

const router = express.Router();

// CREATE A NEW ORDER — CUSTOMER ONLY
router.post("/", protect, allowRoles("customer"), async (req, res) => {
  try {
    const { items, paymentMethod, specialRequirements } = req.body;

    // Validate special requirements
    if (
      specialRequirements !== undefined &&
      typeof specialRequirements !== "string"
    ) {
      return res.status(400).json({
        message: "Invalid special requirements.",
      });
    }

    const cleanRequirements = (specialRequirements || "")
      .trim()
      .slice(0, 300);

    // Validate cart
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "Your cart is empty.",
      });
    }

    if (!["upi", "cod"].includes(paymentMethod)) {
      return res.status(400).json({
        message: "Please select a valid payment method.",
      });
    }

    // Validate food items using backend menu prices
    const validItems = [];

    for (const item of items) {
      const menuItem = menu.find(
        (dish) => dish.id === Number(item.id)
      );

      const quantity = Number(item.quantity);

      if (
        !menuItem ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 20
      ) {
        return res.status(400).json({
          message: "Invalid food item or quantity.",
        });
      }

      validItems.push({
        name: menuItem.name,
        price: menuItem.price,
        quantity,
        image: menuItem.image,
      });
    }

    // Calculate total using trusted backend prices
    const totalAmount = validItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

    // Calculate estimated preparation time
    const totalQuantity = validItems.reduce(
      (total, item) => total + item.quantity,
      0
    );

    const estimatedPrepTimeMinutes = 15 + totalQuantity * 5;

    // Save complete order in MongoDB
    const order = await Order.create({
      customer: req.user.id,
      items: validItems,
      totalAmount,
      paymentMethod,
      paymentStatus: "pending",
      orderStatus: "placed",
      specialRequirements: cleanRequirements,
      estimatedPrepTimeMinutes,
    });

    // Populate customer information for the staff dashboard
    const liveOrder = await Order.findById(order._id).populate(
      "customer",
      "name email phone"
    );

    // Broadcast the new order to connected staff dashboards
    const io = req.app.get("io");

    if (io) {
      io.to("staff").emit("newOrder", liveOrder);
    }

    return res.status(201).json({
      message: "Your order is confirmed!",
      order,
    });
  } catch (error) {
    console.error("Create order error:", error);

    return res.status(500).json({
      message: "Unable to place your order.",
    });
  }
});

// GET CUSTOMER'S ORDERS
router.get(
  "/my-orders",
  protect,
  allowRoles("customer"),
  async (req, res) => {
    try {
      const orders = await Order.find({
        customer: req.user.id,
      }).sort({ createdAt: -1 });

      return res.status(200).json({ orders });
    } catch (error) {
      console.error("Fetch orders error:", error);

      return res.status(500).json({
        message: "Unable to fetch orders.",
      });
    }
  }
);

// GET ALL ORDERS FOR ADMIN AND CHEF
router.get(
  "/",
  protect,
  allowRoles("admin", "chef"),
  async (req, res) => {
    try {
      const orders = await Order.find()
        .populate("customer", "name email phone")
        .sort({ createdAt: -1 });

      return res.status(200).json({ orders });
    } catch (error) {
      console.error("Fetch all orders error:", error);

      return res.status(500).json({
        message: "Unable to fetch orders.",
      });
    }
  }
);

// UPDATE ORDER STATUS — STAFF ONLY
router.patch(
  "/:id/status",
  protect,
  allowRoles("admin", "chef"),
  async (req, res) => {
    try {
      const allowedStatuses = [
        "accepted",
        "preparing",
        "ready",
        "completed",
        "cancelled",
      ];

      const { orderStatus } = req.body;

      if (!allowedStatuses.includes(orderStatus)) {
        return res.status(400).json({
          message: "Invalid order status.",
        });
      }

      // Update order status
      const order = await Order.findByIdAndUpdate(
        req.params.id,
        { orderStatus },
        { new: true, runValidators: true }
      );

      if (!order) {
        return res.status(404).json({
          message: "Order not found.",
        });
      }

      // Populate customer details for staff dashboards
      const updatedOrder = await Order.findById(order._id).populate(
        "customer",
        "name email phone"
      );

      // Broadcast status update to connected staff dashboards
      const io = req.app.get("io");

      if (io) {
        io.to("staff").emit("orderUpdated", updatedOrder);
      }

      return res.status(200).json({
        message: "Order status updated.",
        order: updatedOrder,
      });
    } catch (error) {
      console.error("Update order error:", error);

      return res.status(500).json({
        message: "Unable to update order status.",
      });
    }
  }
);

module.exports = router;
