import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import mongoSanitize from "express-mongo-sanitize";
import path from "path";
import { fileURLToPath } from "url";

import { connectDB } from "./config/db.js";
import { ensureUploadsDir, isCloudinaryConfigured, UPLOADS_DIR } from "./config/cloudinary.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";

import authRoutes from "./routes/authRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import serviceRoutes from "./routes/serviceRoutes.js";
import consultationRoutes from "./routes/consultationRoutes.js";
import enquiryRoutes from "./routes/enquiryRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import utilityRoutes from "./routes/utilityRoutes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT || 5000);

// Trust proxy in production deployments (Render, Railway, Nginx)
if (process.env.NODE_ENV === "production") {
  app.set("trust proxy", 1);
}

// Security headers (allow cross-origin image loading for local /uploads)
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);

// CORS configuration
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:8080,http://localhost:5173")
  .split(",")
  .map((o) => o.trim().replace(/\/$/, ""));

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow same-origin / curl / Postman / mobile requests with no Origin header
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin) || process.env.NODE_ENV !== "production") {
        return callback(null, true);
      }
      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Body parsers & MongoDB operator injection sanitizer
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true, limit: "2mb" }));
app.use(mongoSanitize());

// Global rate limiter
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests from this IP. Please try again later.",
  },
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many authentication attempts. Please try again in 15 minutes.",
  },
});

app.use("/api", apiLimiter);
app.use("/api/auth", authLimiter);

// Serve local uploaded files (when Cloudinary is not configured)
app.use("/uploads", express.static(UPLOADS_DIR));

// Root API welcome route
const apiInfoPayload = () => ({
  success: true,
  service: "Sapnon Ka Kona API",
  status: "running",
  storage: isCloudinaryConfigured() ? "cloudinary" : "local",
  endpoints: {
    health: "/api/health",
    services: "/api/services",
    projects: "/api/projects",
    reviews: "/api/reviews",
    consultations: "/api/consultations",
    enquiries: "/api/enquiries",
    auth: "/api/auth",
  },
});

app.get("/", (_req, res) => {
  res.status(200).json(apiInfoPayload());
});

app.get("/api", (_req, res) => {
  res.status(200).json(apiInfoPayload());
});

// Health check
app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    service: "Sapnon Ka Kona API",
    status: "ok",
    storage: isCloudinaryConfigured() ? "cloudinary" : "local",
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/consultations", consultationRoutes);
app.use("/api/enquiries", enquiryRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api", utilityRoutes);

// 404 & Centralized Error Handler
app.use(notFoundHandler);
app.use(errorHandler);

// Start server after connecting to MongoDB
const start = async () => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET must be defined in environment variables.");
  }

  await ensureUploadsDir("projects");
  await ensureUploadsDir("custom-designs");
  await connectDB();

  app.listen(PORT, () => {
    console.log(
      `Sapnon Ka Kona API running on http://localhost:${PORT} (${process.env.NODE_ENV || "development"})`
    );
    console.log(
      `Media storage mode: ${isCloudinaryConfigured() ? "Cloudinary" : "Local disk (/uploads)"}`
    );
  });
};

start().catch((err) => {
  console.error("Failed to start server:", err.message);
  process.exit(1);
});

export default app;
