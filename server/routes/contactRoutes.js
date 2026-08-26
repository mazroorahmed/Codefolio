import express from "express";
import { sendContactMessage } from "../controllers/contactController.js";

const router = express.Router();

// POST /api/contact/:username — public, no auth needed
// The :username tells the backend who to send the email to
router.post("/:username", sendContactMessage);

export default router;