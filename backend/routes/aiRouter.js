import express from "express";
import rateLimit from "express-rate-limit";

import authMiddleware from "../middleware/authMiddleware.js";
import { summarizeTask } from "../controllers/aiController.js";

const router = express.Router();

// Limit AI requests to 10 per 15 minutes per IP
const aiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        message: "Too many AI requests. Please try again later."
    }
});

// Only logged-in users can access AI features
router.use(authMiddleware);

router.post("/summarize", aiLimiter, summarizeTask);

export default router;