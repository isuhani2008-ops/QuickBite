const jwt = require("jsonwebtoken");

function protect(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Please log in to continue.",
      });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = {
      id: decoded.id,
      role: decoded.role,
      accountType: decoded.accountType || "customer",
    };

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired login session. Please log in again.",
    });
  }
}

function allowRoles(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        message: "You are not authorised to perform this action.",
      });
    }

    next();
  };
}

function requireStaff(req, res, next) {
  if (!req.user || req.user.accountType !== "staff") {
    return res.status(403).json({
      message: "Staff access only.",
    });
  }

  next();
}

module.exports = {
  protect,
  allowRoles,
  requireStaff,
};