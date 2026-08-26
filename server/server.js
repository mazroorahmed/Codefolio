import dotenv from "dotenv";
import express from "express";
import cors from "cors";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";

dotenv.config();

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

// Auth endpoints: /api/auth/register, /api/auth/login, /api/auth/me
app.use("/api/auth", authRoutes);

// Profile/projects/skills endpoints: /api/profile, /api/profile/projects, etc.
app.use("/api/profile", profileRoutes);

// Public portfolio: /api/users/portfolio/:username
app.use("/api/users", userRoutes);

// Contact form: /api/contact/:username
app.use("/api/contact", contactRoutes);

app.get("/", (req, res) => {
  res.json({ message: "CodeFolio API is running" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});