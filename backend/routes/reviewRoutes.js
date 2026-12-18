import { Router } from "express";
import {
  getPublicReviews,
  createReview,
  getMyReviews,
  getAllReviewsAdmin,
  updateReviewAdmin,
  deleteReview,
} from "../controllers/reviewController.js";
import { protect, optionalAuth, authorize } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { reviewSchema } from "../utils/validators.js";

const router = Router();

router.get("/", getPublicReviews);
router.post("/", optionalAuth, validate(reviewSchema), createReview);
router.get("/my", protect, getMyReviews);

router.get("/admin/all", protect, authorize("admin"), getAllReviewsAdmin);
router.patch("/:id", protect, authorize("admin"), updateReviewAdmin);
router.delete("/:id", protect, authorize("admin"), deleteReview);

export default router;
