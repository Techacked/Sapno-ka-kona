import mongoose from "mongoose";

export const CONSULTATION_STATUSES = [
  "pending",
  "confirmed",
  "in_progress",
  "completed",
  "cancelled",
];

const consultationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    name: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      maxlength: [100, "Name cannot exceed 100 characters"],
    },
    email: {
      type: String,
      required: [true, "Email address is required"],
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"],
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
      maxlength: [25, "Phone number cannot exceed 25 characters"],
    },
    propertyType: {
      type: String,
      trim: true,
      default: "Residential",
    },
    propertySize: {
      type: String,
      trim: true,
      default: "",
    },
    location: {
      type: String,
      trim: true,
      default: "",
    },
    designStyle: {
      type: String,
      trim: true,
      default: "",
    },
    budgetRange: {
      type: String,
      trim: true,
      default: "",
    },
    serviceType: {
      type: String,
      trim: true,
      default: "",
    },
    preferredDate: {
      type: String,
      required: [true, "Preferred date is required"],
      trim: true,
    },
    preferredTime: {
      type: String,
      required: [true, "Preferred time is required"],
      trim: true,
    },
    estimatedCost: {
      type: Number,
      default: null,
    },
    message: {
      type: String,
      trim: true,
      default: "",
      maxlength: [2000, "Message cannot exceed 2000 characters"],
    },
    status: {
      type: String,
      enum: CONSULTATION_STATUSES,
      default: "pending",
    },
    adminNotes: {
      type: String,
      trim: true,
      default: "",
      maxlength: [2000, "Admin notes cannot exceed 2000 characters"],
    },
  },
  {
    timestamps: true,
  }
);

consultationSchema.index({ user: 1, createdAt: -1 });
consultationSchema.index({ email: 1, createdAt: -1 });
consultationSchema.index({ status: 1, preferredDate: 1 });

export const Consultation = mongoose.model("Consultation", consultationSchema);
