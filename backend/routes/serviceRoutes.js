import { Router } from "express";
import {
  getServices,
  getServiceBySlug,
  createService,
  updateService,
  deleteService,
} from "../controllers/serviceController.js";
import { protect, optionalAuth, authorize } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { serviceSchema } from "../utils/validators.js";

const router = Router();

router.get("/", optionalAuth, getServices);
router.get("/:slug", optionalAuth, getServiceBySlug);

router.post("/", protect, authorize("admin"), validate(serviceSchema), createService);
router.put("/:id", protect, authorize("admin"), validate(serviceSchema.partial()), updateService);
router.delete("/:id", protect, authorize("admin"), deleteService);

export default router;
