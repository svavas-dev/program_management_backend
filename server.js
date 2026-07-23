require("dotenv").config();

const express = require("express");
const cors = require("cors");

const sequelize = require("./config/db");

// Initialize Models & Associations
require("./models");

// Routes

const app = express();

/* =========================================================
   MIDDLEWARE
========================================================= */

app.use(cors());
app.use(express.json());

/* =========================================================
   ROUTES
========================================================= */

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
    await sequelize.sync({ alter: true });
    console.log("✓ Models synced");

    const PORT = process.env.PORT || 9000;

    app.listen(PORT, () => {
      console.log(`Program Manager running on port ${PORT}`);
    });

  } catch (err) {
    console.error("DB Connection Failed:", err);
  }
})();