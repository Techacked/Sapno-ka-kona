import { Router } from "express";
import {
  createConsultation,
  getMyConsultations,
  getAllConsultations,
  updateConsultationStatus,
  deleteConsultation,
} from "../controllers/consultationController.js";
import { protect, optionalAuth, authorize } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import {
  consultationSchema,
  updateConsultationStatusSchema,
} from "../utils/validators.js";

const router = Router();

router.post("/", optionalAuth, validate(consultationSchema), createConsultation);
router.get("/my", protect, getMyConsultations);

router.get("/", protect, authorize("admin"), getAllConsultations);
router.patch(
  "/:id/status",
  protect,
  authorize("admin"),
  validate(updateConsultationStatusSchema),
  updateConsultationStatus
);
router.delete("/:id", protect, authorize("admin"), deleteConsultation);

export default router;
