import { Router } from "express";
import {
  calculateEstimate,
  handleChatMessage,
} from "../controllers/utilityController.js";

const router = Router();

router.post("/calculator/estimate", calculateEstimate);
router.post("/chat", handleChatMessage);

export default router;
