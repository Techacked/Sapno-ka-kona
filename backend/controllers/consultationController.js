import { Consultation, CONSULTATION_STATUSES } from "../models/Consultation.js";
import { AppError } from "../utils/AppError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { sendEmail } from "../config/mailer.js";
import {
  buildAdminNotificationEmail,
  buildBookingConfirmationEmail,
} from "../utils/emailTemplates.js";

export const createConsultation = asyncHandler(async (req, res) => {
  const consultation = await Consultation.create({
    ...req.body,
    user: req.user?._id || null,
    status: "pending",
  });

  // Fire-and-forget email notifications (never fail the API if SMTP isn't set)
  const customerMail = buildBookingConfirmationEmail(consultation);
  sendEmail({ to: consultation.email, ...customerMail }).catch(() => {});

  const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL || process.env.EMAIL_FROM;
  if (adminEmail) {
    const adminMail = buildAdminNotificationEmail("New Consultation Booking", {
      Name: consultation.name,
      Email: consultation.email,
      Phone: consultation.phone,
      Date: consultation.preferredDate,
      Time: consultation.preferredTime,
      Property: consultation.propertyType,
      Size: consultation.propertySize,
      Location: consultation.location,
      Style: consultation.designStyle,
      Budget: consultation.budgetRange,
      Message: consultation.message,
    });
    sendEmail({ to: adminEmail, ...adminMail }).catch(() => {});
  }

  res.status(201).json({
    success: true,
    message: "Your appointment has been booked successfully!",
    consultation,
  });
});

export const getMyConsultations = asyncHandler(async (req, res) => {
  const consultations = await Consultation.find({
    $or: [{ user: req.user._id }, { email: req.user.email }],
  }).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: consultations.length,
    consultations,
  });
});

export const getAllConsultations = asyncHandler(async (req, res) => {
  const { status, search } = req.query;
  const filter = {};

  if (status && CONSULTATION_STATUSES.includes(status)) {
    filter.status = status;
  }

  if (search && String(search).trim()) {
    const safeSearch = String(search).trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(safeSearch, "i");
    filter.$or = [{ name: regex }, { email: regex }, { phone: regex }, { location: regex }];
  }

  const consultations = await Consultation.find(filter)
    .populate("user", "name email phone")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: consultations.length,
    consultations,
  });
});

export const updateConsultationStatus = asyncHandler(async (req, res, next) => {
  const { status, adminNotes } = req.body;

  if (status && !CONSULTATION_STATUSES.includes(status)) {
    return next(new AppError("Invalid consultation status.", 400));
  }

  const updates = {};
  if (status) updates.status = status;
  if (adminNotes !== undefined) updates.adminNotes = adminNotes;

  const consultation = await Consultation.findByIdAndUpdate(
    req.params.id,
    updates,
    { new: true, runValidators: true }
  );

  if (!consultation) {
    return next(new AppError("Consultation booking not found.", 404));
  }

  res.status(200).json({
    success: true,
    message: "Consultation status updated.",
    consultation,
  });
});

export const deleteConsultation = asyncHandler(async (req, res, next) => {
  const consultation = await Consultation.findByIdAndDelete(req.params.id);
  if (!consultation) {
    return next(new AppError("Consultation booking not found.", 404));
  }

  res.status(200).json({
    success: true,
    message: "Consultation deleted.",
  });
});
