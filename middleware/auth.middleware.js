const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authorization token missing",
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    console.log("\n========== JWT AUTH ==========");
    console.log("Decoded JWT:", decoded);
    console.log("Decoded JWT ID:", decoded.id);
    console.log("Decoded JWT User ID:", decoded.userId);
    console.log("Decoded JWT Email:", decoded.email);
    console.log("==============================\n");

    req.user = decoded;

    next();
  } catch (err) {
    console.error("JWT Verification Error:", err.message);

    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};