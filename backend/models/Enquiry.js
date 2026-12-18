import mongoose from "mongoose";

export const ENQUIRY_TYPES = ["contact", "newsletter", "custom_design", "calculator"];
export const ENQUIRY_STATUSES = ["new", "reviewed", "replied", "resolved", "archived"];

const attachmentSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    publicId: { type: String, default: "" },
    originalName: { type: String, default: "" },
    mimeType: { type: String, default: "" },
    size: { type: Number, default: 0 },
  },
  { _id: true }
);

const enquirySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    type: {
      type: String,
      enum: ENQUIRY_TYPES,
      default: "contact",
    },
    name: {
      type: String,
      trim: true,
      default: "",
      maxlength: 100,
    },
    email: {
      type: String,
      lowercase: true,
      trim: true,
      default: "",
    },
    phone: {
      type: String,
      trim: true,
      default: "",
      maxlength: 30,
    },
    contact: {
      type: String,
      trim: true,
      default: "",
      maxlength: 120,
    },
    location: {
      type: String,
      trim: true,
      default: "",
      maxlength: 150,
    },
    budget: {
      type: String,
      trim: true,
      default: "",
      maxlength: 80,
    },
    subject: {
      type: String,
      trim: true,
      default: "",
      maxlength: 150,
    },
    message: {
      type: String,
      trim: true,
      default: "",
      maxlength: 4000,
    },
    attachments: {
      type: [attachmentSchema],
      default: [],
    },
    metadata: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    status: {
      type: String,
      enum: ENQUIRY_STATUSES,
      default: "new",
    },
    adminReply: {
      type: String,
      trim: true,
      default: "",
      maxlength: 2000,
    },
  },
  {
    timestamps: true,
  }
);

enquirySchema.index({ user: 1, createdAt: -1 });
enquirySchema.index({ email: 1, createdAt: -1 });
enquirySchema.index({ type: 1, status: 1, createdAt: -1 });

export const Enquiry = mongoose.model("Enquiry", enquirySchema);
