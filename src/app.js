const express = require("express");
const cors = require("cors");

const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());              // ✅ middleware first
app.use(express.json());      

app.use("/api/users", userRoutes); // existing
app.use("/api/auth", authRoutes);  // 🔥 NEW

module.exports = app;