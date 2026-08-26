import express from "express";
import { getPublicPortfolio } from "../controllers/userController.js";

const router = express.Router();

// GET /api/users/portfolio/:username — public, no auth needed
router.get("/portfolio/:username", getPublicPortfolio);

export default router;