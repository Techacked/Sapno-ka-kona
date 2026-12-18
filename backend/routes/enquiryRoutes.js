import { Router } from "express";
import {
  createEnquiry,
  submitCustomDesign,
  getMyEnquiries,
  getAllEnquiries,
  updateEnquiry,
  deleteEnquiry,
} from "../controllers/enquiryController.js";
import { protect, optionalAuth, authorize } from "../middleware/auth.js";
import { uploadDesignFiles } from "../middleware/upload.js";
import { validate } from "../middleware/validate.js";
import { enquirySchema, updateEnquirySchema } from "../utils/validators.js";

const router = Router();

router.post("/", optionalAuth, validate(enquirySchema), createEnquiry);
router.post(
  "/custom-design",
  optionalAuth,
  uploadDesignFiles.array("files", 5),
  submitCustomDesign
);
router.get("/my", protect, getMyEnquiries);

router.get("/", protect, authorize("admin"), getAllEnquiries);
router.patch(
  "/:id",
  protect,
  authorize("admin"),
  validate(updateEnquirySchema),
  updateEnquiry
);
router.delete("/:id", protect, authorize("admin"), deleteEnquiry);

export default router;
