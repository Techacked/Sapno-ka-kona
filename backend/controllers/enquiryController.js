import { Enquiry, ENQUIRY_STATUSES, ENQUIRY_TYPES } from "../models/Enquiry.js";
import { AppError } from "../utils/AppError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { uploadFile, deleteFile } from "../config/cloudinary.js";
import { sendEmail } from "../config/mailer.js";
import { isValidEmailAddress, isValidPhoneNumber } from "../utils/validators.js";
import {
  buildAdminNotificationEmail,
  buildEnquiryAckEmail,
} from "../utils/emailTemplates.js";

const getBaseUrl = (req) => `${req.protocol}://${req.get("host")}`;

export const createEnquiry = asyncHandler(async (req, res, next) => {
  const {
    type = "contact",
    name = "",
    email = "",
    phone = "",
    contact = "",
    location = "",
    budget = "",
    subject = "",
    message = "",
    metadata = {},
  } = req.body;

  if (!ENQUIRY_TYPES.includes(type)) {
    return next(new AppError("Invalid enquiry type.", 400));
  }

  if (!email && !phone && !contact) {
    return next(new AppError("Please provide an email address or phone number.", 400));
  }

  const normalizedEmail = email ? email.toLowerCase() : "";

  const enquiry = await Enquiry.create({
    user: req.user?._id || null,
    type,
    name: name || req.user?.name || "",
    email: normalizedEmail || req.user?.email || "",
    phone,
    contact: contact || phone || normalizedEmail,
    location,
    budget,
    subject,
    message,
    metadata,
    status: "new",
  });

  if (enquiry.email) {
    const typeLabel = type === "newsletter" ? "query" : "enquiry";
    sendEmail({
      to: enquiry.email,
      ...buildEnquiryAckEmail(enquiry.name, typeLabel),
    }).catch(() => {});
  }

  const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL || process.env.EMAIL_FROM;
  if (adminEmail) {
    sendEmail({
      to: adminEmail,
      ...buildAdminNotificationEmail(`New ${type.replace("_", " ")} received`, {
        Name: enquiry.name,
        Email: enquiry.email,
        Phone: enquiry.phone || enquiry.contact,
        Location: enquiry.location,
        Budget: enquiry.budget,
        Message: enquiry.message,
      }),
    }).catch(() => {});
  }

  res.status(201).json({
    success: true,
    message:
      type === "newsletter"
        ? "Your query has been sent successfully!"
        : "Enquiry submitted successfully! We will contact you shortly.",
    enquiry,
  });
});

export const submitCustomDesign = asyncHandler(async (req, res, next) => {
  const { name, contact, description, message, location, budget } = req.body;

  if (!name || !contact || !(description || message)) {
    return next(
      new AppError("Name, contact (phone or email), and design description are required.", 400)
    );
  }

  const normalizedContact = String(contact).trim();
  const isEmail = isValidEmailAddress(normalizedContact);
  if (!isEmail && !isValidPhoneNumber(normalizedContact)) {
    return next(new AppError("Please enter a valid phone number or email address.", 400));
  }
  const baseUrl = getBaseUrl(req);
  const attachments = [];

  if (Array.isArray(req.files) && req.files.length > 0) {
    for (const file of req.files) {
      const uploaded = await uploadFile(file, "custom-designs", baseUrl);
      attachments.push({
        url: uploaded.url,
        publicId: uploaded.publicId,
        originalName: uploaded.originalName,
        mimeType: uploaded.mimeType,
        size: uploaded.size,
      });
    }
  }

  const enquiry = await Enquiry.create({
    user: req.user?._id || null,
    type: "custom_design",
    name: String(name).trim(),
    email: isEmail ? normalizedContact.toLowerCase() : req.user?.email || "",
    phone: !isEmail ? normalizedContact : "",
    contact: normalizedContact,
    location: location || "",
    budget: budget || "",
    subject: "Custom Interior Design Submission",
    message: String(description || message).trim(),
    attachments,
    status: "new",
  });

  if (enquiry.email) {
    sendEmail({
      to: enquiry.email,
      ...buildEnquiryAckEmail(enquiry.name, "custom design submission"),
    }).catch(() => {});
  }

  res.status(201).json({
    success: true,
    message: "Design submitted successfully!",
    enquiry,
  });
});

export const getMyEnquiries = asyncHandler(async (req, res) => {
  const enquiries = await Enquiry.find({
    $or: [{ user: req.user._id }, { email: req.user.email }],
  }).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: enquiries.length,
    enquiries,
  });
});

export const getAllEnquiries = asyncHandler(async (req, res) => {
  const { type, status } = req.query;
  const filter = {};

  if (type && ENQUIRY_TYPES.includes(type)) filter.type = type;
  if (status && ENQUIRY_STATUSES.includes(status)) filter.status = status;

  const enquiries = await Enquiry.find(filter)
    .populate("user", "name email phone")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: enquiries.length,
    enquiries,
  });
});

export const updateEnquiry = asyncHandler(async (req, res, next) => {
  const { status, adminReply } = req.body;
  if (status && !ENQUIRY_STATUSES.includes(status)) {
    return next(new AppError("Invalid enquiry status.", 400));
  }

  const updates = {};
  if (status) updates.status = status;
  if (adminReply !== undefined) updates.adminReply = adminReply;

  const enquiry = await Enquiry.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  });

  if (!enquiry) {
    return next(new AppError("Enquiry not found.", 404));
  }

  res.status(200).json({
    success: true,
    message: "Enquiry updated.",
    enquiry,
  });
});

export const deleteEnquiry = asyncHandler(async (req, res, next) => {
  const enquiry = await Enquiry.findById(req.params.id);
  if (!enquiry) {
    return next(new AppError("Enquiry not found.", 404));
  }

  for (const att of enquiry.attachments || []) {
    if (att.publicId) {
      await deleteFile(att.publicId);
    }
  }

  await enquiry.deleteOne();

  res.status(200).json({
    success: true,
    message: "Enquiry deleted.",
  });
});
