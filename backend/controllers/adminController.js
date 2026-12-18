import { User } from "../models/User.js";
import { Project } from "../models/Project.js";
import { Service } from "../models/Service.js";
import { Consultation } from "../models/Consultation.js";
import { Enquiry } from "../models/Enquiry.js";
import { Review } from "../models/Review.js";
import { AppError } from "../utils/AppError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getDashboardStats = asyncHandler(async (_req, res) => {
  const [
    totalProjects,
    publishedProjects,
    totalServices,
    totalConsultations,
    pendingConsultations,
    confirmedConsultations,
    totalEnquiries,
    newEnquiries,
    totalReviews,
    pendingReviews,
    totalCustomers,
    recentConsultations,
    recentEnquiries,
    bookingsByStatus,
  ] = await Promise.all([
    Project.countDocuments(),
    Project.countDocuments({ status: "published" }),
    Service.countDocuments({ isActive: true }),
    Consultation.countDocuments(),
    Consultation.countDocuments({ status: "pending" }),
    Consultation.countDocuments({ status: "confirmed" }),
    Enquiry.countDocuments(),
    Enquiry.countDocuments({ status: "new" }),
    Review.countDocuments(),
    Review.countDocuments({ isApproved: false }),
    User.countDocuments({ role: "customer" }),
    Consultation.find().sort({ createdAt: -1 }).limit(5),
    Enquiry.find().sort({ createdAt: -1 }).limit(5),
    Consultation.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]),
  ]);

  res.status(200).json({
    success: true,
    stats: {
      totalProjects,
      publishedProjects,
      totalServices,
      totalConsultations,
      pendingConsultations,
      confirmedConsultations,
      totalEnquiries,
      newEnquiries,
      totalReviews,
      pendingReviews,
      totalCustomers,
      bookingsByStatus,
    },
    recentConsultations,
    recentEnquiries,
  });
});

export const getCustomers = asyncHandler(async (_req, res) => {
  const users = await User.find().sort({ createdAt: -1 });
  res.status(200).json({
    success: true,
    count: users.length,
    users,
  });
});

export const updateUserAdmin = asyncHandler(async (req, res, next) => {
  const { isActive, role } = req.body;
  const user = await User.findById(req.params.id);

  if (!user) {
    return next(new AppError("User not found.", 404));
  }

  // Prevent self-lockout
  if (String(user._id) === String(req.user._id) && isActive === false) {
    return next(new AppError("You cannot deactivate your own admin account.", 400));
  }

  if (typeof isActive === "boolean") user.isActive = isActive;
  if (role && ["customer", "admin"].includes(role)) user.role = role;

  await user.save();

  res.status(200).json({
    success: true,
    message: "User updated.",
    user,
  });
});
