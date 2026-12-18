import mongoose from "mongoose";

const processStepSchema = new mongoose.Schema(
  {
    step: { type: Number, required: true },
    icon: { type: String, default: "🎨" },
    title: { type: String, required: true, trim: true },
    text: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const serviceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Service title is required"],
      trim: true,
      maxlength: [100, "Title cannot exceed 100 characters"],
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    icon: {
      type: String,
      default: "Home",
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Short description is required"],
      trim: true,
      maxlength: [400, "Description cannot exceed 400 characters"],
    },
    details: {
      type: String,
      trim: true,
      default: "",
      maxlength: [3000, "Details cannot exceed 3000 characters"],
    },
    heroEyebrow: {
      type: String,
      trim: true,
      default: "Design Your Sanctuary",
    },
    heroHeadline: {
      type: String,
      trim: true,
      default: "",
    },
    heroHighlight: {
      type: String,
      trim: true,
      default: "",
    },
    startingPrice: {
      type: String,
      trim: true,
      default: "",
    },
    features: {
      type: [String],
      default: [],
    },
    processSteps: {
      type: [processStepSchema],
      default: [],
    },
    relatedCategory: {
      type: String,
      trim: true,
      default: "",
    },
    order: {
      type: Number,
      default: 0,
    },
    isComingSoon: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

serviceSchema.index({ isActive: 1, order: 1 });

export const Service = mongoose.model("Service", serviceSchema);
