import { z } from "zod";
import { PROJECT_CATEGORIES } from "../models/Project.js";
import { CONSULTATION_STATUSES } from "../models/Consultation.js";
import { ENQUIRY_STATUSES, ENQUIRY_TYPES } from "../models/Enquiry.js";

export const isValidPhoneNumber = (value) =>
  /^\+?[0-9\s().-]+$/.test(value) && (value.match(/[0-9]/g) || []).length >= 7;

export const isValidEmailAddress = (value) =>
  z.string().email().safeParse(value).success;

const optionalPhoneSchema = (maxLength) =>
  z
    .string()
    .trim()
    .max(maxLength)
    .refine(
      (value) => value === "" || isValidPhoneNumber(value),
      "Please enter a valid phone number"
    )
    .optional();

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(80),
  email: z.string().trim().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters").max(100),
  phone: optionalPhoneSchema(25),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export const updateProfileSchema = z.object({
  name: z.string().trim().min(2).max(80).optional(),
  phone: optionalPhoneSchema(25),
  address: z.string().trim().max(200).optional(),
  city: z.string().trim().max(80).optional(),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z.string().min(6, "New password must be at least 6 characters").max(100),
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address"),
});

export const resetPasswordSchema = z.object({
  password: z.string().min(6, "Password must be at least 6 characters").max(100),
});

export const consultationSchema = z.object({
  name: z.string().trim().min(2, "Full name is required").max(100),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z.string().trim().max(25).refine(isValidPhoneNumber, "Please enter a valid phone number"),
  propertyType: z.string().trim().max(80).optional(),
  propertySize: z.string().trim().max(80).optional(),
  location: z.string().trim().max(150).optional(),
  designStyle: z.string().trim().max(80).optional(),
  budgetRange: z.string().trim().max(80).optional(),
  serviceType: z.string().trim().max(100).optional(),
  preferredDate: z.string().trim().min(1, "Preferred date is required"),
  preferredTime: z.string().trim().min(1, "Preferred time is required"),
  estimatedCost: z.union([z.number(), z.null()]).optional(),
  message: z.string().trim().max(2000).optional(),
});

export const updateConsultationStatusSchema = z.object({
  status: z.enum(CONSULTATION_STATUSES).optional(),
  adminNotes: z.string().trim().max(2000).optional(),
});

export const enquirySchema = z.object({
  type: z.enum(ENQUIRY_TYPES).optional().default("contact"),
  name: z.string().trim().max(100).optional(),
  email: z.string().trim().email("Please enter a valid email").or(z.literal("")).optional(),
  phone: optionalPhoneSchema(30),
  contact: z.string().trim().max(120).optional(),
  location: z.string().trim().max(150).optional(),
  budget: z.string().trim().max(80).optional(),
  subject: z.string().trim().max(150).optional(),
  message: z.string().trim().max(4000).optional(),
  metadata: z.record(z.any()).optional(),
});

export const updateEnquirySchema = z.object({
  status: z.enum(ENQUIRY_STATUSES).optional(),
  adminReply: z.string().trim().max(2000).optional(),
});

export const reviewSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(80),
  email: z.string().trim().email("Invalid email").or(z.literal("")).optional(),
  location: z.string().trim().min(2, "Location is required").max(80),
  rating: z.coerce.number().min(1).max(5),
  text: z.string().trim().min(10, "Review must be at least 10 characters").max(1000),
  project: z.string().trim().optional().nullable(),
});

export const serviceSchema = z.object({
  title: z.string().trim().min(2).max(100),
  slug: z.string().trim().max(120).optional(),
  icon: z.string().trim().max(40).optional(),
  description: z.string().trim().min(5).max(400),
  details: z.string().trim().max(3000).optional(),
  heroEyebrow: z.string().trim().max(100).optional(),
  heroHeadline: z.string().trim().max(150).optional(),
  heroHighlight: z.string().trim().max(100).optional(),
  startingPrice: z.string().trim().max(80).optional(),
  features: z.array(z.string()).optional(),
  processSteps: z
    .array(
      z.object({
        step: z.coerce.number(),
        icon: z.string().optional(),
        title: z.string().trim().min(1),
        text: z.string().trim().min(1),
      })
    )
    .optional(),
  relatedCategory: z.string().trim().max(80).optional(),
  order: z.coerce.number().optional(),
  isComingSoon: z.boolean().optional(),
  isActive: z.boolean().optional(),
});

export const projectCategoryEnum = PROJECT_CATEGORIES;
