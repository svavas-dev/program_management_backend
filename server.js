require("dotenv").config();

const express = require("express");


const sequelize = require("./config/db");

// Initialize Models & Associations
require("./models");

// Routes

const app = express();
const provisioningRoutes = require("./routes/provisioning.routes");
const invitationRoutes = require("./routes/invitation.routes");



/* =========================================================
   MIDDLEWARE
========================================================= */


app.use(express.json());

/* =========================================================
   ROUTES
========================================================= */
app.use((req, res, next) => {
  console.log("➡️ Program Manager:", req.method, req.originalUrl);
  next();
});
app.use("/api/provisioning", provisioningRoutes);
app.use("/api/invitations", invitationRoutes);

app.get("/", (req, res) => {
  res.send("Program Manager is running...");
});


/* =========================================================
   GLOBAL ERROR HANDLER
========================================================= */

app.use((err, req, res, next) => {
  console.error("Server Error:", err);

  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

/* =========================================================
   START SERVER AFTER DB CONNECTION
========================================================= */

(async () => {
  try {
    await sequelize.authenticate();
    console.log("✓ Database connected");

    // Sync all models (Development Only)
    // await sequelize.sync({ alter: true });
    // console.log("✓ Models synced");

    const PORT = process.env.PORT || 8500;

    app.listen(PORT, () => {
      console.log(`Program Manager running on port ${PORT}`);
    });

  } catch (err) {
    console.error("DB Connection Failed:", err);
  }
})();