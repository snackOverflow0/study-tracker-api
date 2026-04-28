import express from "express";
import { addLog, getLogs, getStreak } from "../controllers/logController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/logs", authMiddleware, addLog);
router.get("/logs", authMiddleware, getLogs);
router.get("/streak", authMiddleware, getStreak);

export default router;