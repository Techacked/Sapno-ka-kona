import { Router } from "express";
import {
  getDashboardStats,
  getCustomers,
  updateUserAdmin,
} from "../controllers/adminController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = Router();

router.use(protect, authorize("admin"));

router.get("/stats", getDashboardStats);
router.get("/users", getCustomers);
router.patch("/users/:id", updateUserAdmin);

export default router;
