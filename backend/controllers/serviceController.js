import { Service } from "../models/Service.js";
import { AppError } from "../utils/AppError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { slugify } from "../utils/slugify.js";

export const getServices = asyncHandler(async (req, res) => {
  const filter = req.user?.role === "admin" && req.query.all === "true"
    ? {}
    : { isActive: true };

  const services = await Service.find(filter).sort({ order: 1, createdAt: 1 });

  res.status(200).json({
    success: true,
    count: services.length,
    services,
  });
});

export const getServiceBySlug = asyncHandler(async (req, res, next) => {
  const service = await Service.findOne({ slug: req.params.slug.toLowerCase() });
  if (!service || (!service.isActive && req.user?.role !== "admin")) {
    return next(new AppError("Service not found.", 404));
  }

  res.status(200).json({
    success: true,
    service,
  });
});

export const createService = asyncHandler(async (req, res, next) => {
  const { title, slug: customSlug } = req.body;
  const slug = slugify(customSlug || title);

  const existing = await Service.findOne({ slug });
  if (existing) {
    return next(new AppError("A service with this slug already exists.", 409));
  }

  const service = await Service.create({
    ...req.body,
    slug,
  });

  res.status(201).json({
    success: true,
    message: "Service created successfully.",
    service,
  });
});

export const updateService = asyncHandler(async (req, res, next) => {
  const updates = { ...req.body };
  if (updates.slug) {
    updates.slug = slugify(updates.slug);
  }

  const service = await Service.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  });

  if (!service) {
    return next(new AppError("Service not found.", 404));
  }

  res.status(200).json({
    success: true,
    message: "Service updated successfully.",
    service,
  });
});

export const deleteService = asyncHandler(async (req, res, next) => {
  const service = await Service.findByIdAndDelete(req.params.id);
  if (!service) {
    return next(new AppError("Service not found.", 404));
  }

  res.status(200).json({
    success: true,
    message: "Service deleted successfully.",
  });
});
