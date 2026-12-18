import { Review } from "../models/Review.js";
import { AppError } from "../utils/AppError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getPublicReviews = asyncHandler(async (_req, res) => {
  const reviews = await Review.find({ isApproved: true })
    .sort({ featured: -1, createdAt: -1 })
    .limit(20);

  res.status(200).json({
    success: true,
    count: reviews.length,
    reviews,
  });
});

export const createReview = asyncHandler(async (req, res) => {
  const { name, email, location, rating, text, project } = req.body;

  const review = await Review.create({
    user: req.user?._id || null,
    project: project || null,
    name: name || req.user?.name,
    email: email || req.user?.email || "",
    location,
    rating: Number(rating),
    text,
    isApproved: false, // Require admin approval before publishing
    featured: false,
  });

  res.status(201).json({
    success: true,
    message: "Thank you for your review! It will be published after admin approval.",
    review,
  });
});

export const getMyReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.status(200).json({
    success: true,
    count: reviews.length,
    reviews,
  });
});

export const getAllReviewsAdmin = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.approved === "true") filter.isApproved = true;
  if (req.query.approved === "false") filter.isApproved = false;

  const reviews = await Review.find(filter)
    .populate("user", "name email")
    .sort({ isApproved: 1, createdAt: -1 });

  res.status(200).json({
    success: true,
    count: reviews.length,
    reviews,
  });
});

export const updateReviewAdmin = asyncHandler(async (req, res, next) => {
  const { isApproved, featured } = req.body;
  const review = await Review.findById(req.params.id);

  if (!review) {
    return next(new AppError("Review not found.", 404));
  }

  if (typeof isApproved === "boolean") {
    review.isApproved = isApproved;
    if (isApproved) {
      review.approvedBy = req.user._id;
      review.approvedAt = new Date();
    } else {
      review.approvedBy = null;
      review.approvedAt = null;
    }
  }

  if (typeof featured === "boolean") {
    review.featured = featured;
  }

  await review.save();

  res.status(200).json({
    success: true,
    message: "Review updated.",
    review,
  });
});

export const deleteReview = asyncHandler(async (req, res, next) => {
  const review = await Review.findByIdAndDelete(req.params.id);
  if (!review) {
    return next(new AppError("Review not found.", 404));
  }

  res.status(200).json({
    success: true,
    message: "Review deleted.",
  });
});
