import multer from "multer";
import path from "path";
import { AppError } from "../utils/AppError.js";

const IMAGE_MIME_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/gif",
]);

const DESIGN_MIME_TYPES = new Set([
  ...IMAGE_MIME_TYPES,
  "video/mp4",
  "video/webm",
  "video/quicktime",
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
]);

const IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);
const DESIGN_EXTS = new Set([
  ...IMAGE_EXTS,
  ".mp4",
  ".webm",
  ".mov",
  ".pdf",
  ".doc",
  ".docx",
  ".ppt",
  ".pptx",
]);

const storage = multer.memoryStorage();

export const uploadProjectImages = multer({
  storage,
  limits: {
    fileSize: 8 * 1024 * 1024, // 8 MB per image
    files: 10,
  },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (IMAGE_MIME_TYPES.has(file.mimetype) && IMAGE_EXTS.has(ext)) {
      cb(null, true);
    } else {
      cb(new AppError("Only JPG, PNG, WEBP, and GIF images are allowed.", 400));
    }
  },
});

export const uploadDesignFiles = multer({
  storage,
  limits: {
    fileSize: 15 * 1024 * 1024, // 15 MB per file
    files: 5,
  },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (DESIGN_MIME_TYPES.has(file.mimetype) && DESIGN_EXTS.has(ext)) {
      cb(null, true);
    } else {
      cb(
        new AppError(
          "Unsupported file type. Allowed: images, MP4/WebM/MOV videos, PDF, DOC/DOCX, PPT/PPTX.",
          400
        )
      );
    }
  },
});
