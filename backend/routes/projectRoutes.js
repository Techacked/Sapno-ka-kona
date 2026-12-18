import { Router } from "express";
import {
  getCategories,
  getProjects,
  getProjectBySlug,
  createProject,
  updateProject,
  deleteProject,
  deleteProjectImage,
} from "../controllers/projectController.js";
import { protect, optionalAuth, authorize } from "../middleware/auth.js";
import { uploadProjectImages } from "../middleware/upload.js";

const router = Router();

router.get("/categories", getCategories);
router.get("/", optionalAuth, getProjects);
router.get("/:slug", optionalAuth, getProjectBySlug);

// Admin only
router.post(
  "/",
  protect,
  authorize("admin"),
  uploadProjectImages.array("images", 10),
  createProject
);
router.put(
  "/:id",
  protect,
  authorize("admin"),
  uploadProjectImages.array("images", 10),
  updateProject
);
router.delete(
  "/:id/images/:imageId",
  protect,
  authorize("admin"),
  deleteProjectImage
);
router.delete("/:id", protect, authorize("admin"), deleteProject);

export default router;
