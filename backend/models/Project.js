import mongoose from "mongoose";

export const PROJECT_CATEGORIES = [
  "Residential",
  "Commercial",
  "Office",
  "Bedroom",
  "Kitchen",
  "Living Room",
  "Dining Room",
  "Decor",
  "Renovation",
  "Bathroom",
];

const projectImageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true, trim: true },
    publicId: { type: String, default: "" },
    caption: { type: String, default: "", trim: true },
    isPrimary: { type: Boolean, default: false },
  },
  { _id: true }
);

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Project title is required"],
      trim: true,
      maxlength: [120, "Title cannot exceed 120 characters"],
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    category: {
      type: String,
      required: [true, "Project category is required"],
      enum: PROJECT_CATEGORIES,
    },
    description: {
      type: String,
      required: [true, "Short description is required"],
      trim: true,
      maxlength: [500, "Description cannot exceed 500 characters"],
    },
    fullDetails: {
      type: String,
      trim: true,
      default: "",
      maxlength: [5000, "Details cannot exceed 5000 characters"],
    },
    location: {
      type: String,
      trim: true,
      default: "",
    },
    area: {
      type: String,
      trim: true,
      default: "",
    },
    budget: {
      type: String,
      trim: true,
      default: "",
    },
    style: {
      type: String,
      trim: true,
      default: "Modern",
    },
    completionYear: {
      type: Number,
      min: 2000,
      max: 2100,
      default: () => new Date().getFullYear(),
    },
    videoUrl: {
      type: String,
      trim: true,
      default: "",
    },
    highlights: {
      type: [String],
      default: [],
    },
    images: {
      type: [projectImageSchema],
      default: [],
    },
    featured: {
      type: Boolean,
      default: false,
    },
    showOnHome: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: ["published", "draft"],
      default: "published",
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

projectSchema.index({ category: 1, status: 1 });
projectSchema.index({ showOnHome: 1, status: 1, createdAt: -1 });
projectSchema.index({ title: "text", description: "text", category: "text", style: "text" });

export const Project = mongoose.model("Project", projectSchema);
