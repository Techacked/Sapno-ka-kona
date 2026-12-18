import { Project, PROJECT_CATEGORIES } from "../models/Project.js";
import { AppError } from "../utils/AppError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { slugify } from "../utils/slugify.js";
import { uploadFile, deleteFile } from "../config/cloudinary.js";

const getBaseUrl = (req) => `${req.protocol}://${req.get("host")}`;

const parseArrayField = (val) => {
  if (!val) return [];
  if (Array.isArray(val)) return val.filter(Boolean).map(String);
  if (typeof val === "string") {
    try {
      const parsed = JSON.parse(val);
      if (Array.isArray(parsed)) return parsed.filter(Boolean).map(String);
    } catch {
      return val
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    }
  }
  return [];
};

const parseBoolean = (val, fallback = false) => {
  if (typeof val === "boolean") return val;
  if (typeof val === "string") return val === "true" || val === "1";
  return fallback;
};

export const getCategories = (_req, res) => {
  res.status(200).json({
    success: true,
    categories: PROJECT_CATEGORIES,
  });
};

export const getProjects = asyncHandler(async (req, res) => {
  const {
    category,
    search,
    featured,
    showOnHome,
    status,
    page = 1,
    limit = 50,
  } = req.query;

  const filter = {};
  const isAdmin = req.user?.role === "admin";

  if (!isAdmin) {
    filter.status = "published";
  } else if (status && ["published", "draft"].includes(status)) {
    filter.status = status;
  }

  if (category && category !== "All") {
    filter.category = category;
  }

  if (featured === "true") filter.featured = true;
  if (showOnHome === "true") filter.showOnHome = true;

  if (search && String(search).trim()) {
    const safeSearch = String(search).trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(safeSearch, "i");
    filter.$or = [
      { title: regex },
      { description: regex },
      { category: regex },
      { style: regex },
      { location: regex },
    ];
  }

  const pageNum = Math.max(1, Number(page) || 1);
  const limitNum = Math.min(100, Math.max(1, Number(limit) || 50));
  const skip = (pageNum - 1) * limitNum;

  const [projects, total] = await Promise.all([
    Project.find(filter)
      .sort({ showOnHome: -1, featured: -1, createdAt: -1 })
      .skip(skip)
      .limit(limitNum),
    Project.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    count: projects.length,
    total,
    page: pageNum,
    pages: Math.ceil(total / limitNum) || 1,
    projects,
  });
});

export const getProjectBySlug = asyncHandler(async (req, res, next) => {
  const { slug } = req.params;
  const project = await Project.findOne({ slug: slug.toLowerCase() });

  if (!project) {
    return next(new AppError("Project not found.", 404));
  }

  if (project.status !== "published" && req.user?.role !== "admin") {
    return next(new AppError("Project not found.", 404));
  }

  res.status(200).json({
    success: true,
    project,
  });
});

export const createProject = asyncHandler(async (req, res) => {
  const {
    title,
    slug: customSlug,
    category,
    description,
    fullDetails,
    location,
    area,
    budget,
    style,
    completionYear,
    videoUrl,
    highlights,
    featured,
    showOnHome,
    status,
    imageUrls,
  } = req.body;

  let slug = slugify(customSlug || title);
  const existing = await Project.findOne({ slug });
  if (existing) {
    slug = `${slug}-${Date.now().toString().slice(-4)}`;
  }

  const images = [];
  const baseUrl = getBaseUrl(req);

  // Add any uploaded image files (Cloudinary or local fallback)
  if (Array.isArray(req.files) && req.files.length > 0) {
    for (const file of req.files) {
      const uploaded = await uploadFile(file, "projects", baseUrl);
      images.push({
        url: uploaded.url,
        publicId: uploaded.publicId,
        caption: title,
        isPrimary: images.length === 0,
      });
    }
  }

  // Also allow optional external/existing image URLs
  const urls = parseArrayField(imageUrls);
  for (const url of urls) {
    if (/^(https?:\/\/|\/)/.test(url)) {
      images.push({
        url: url.trim(),
        publicId: "",
        caption: title,
        isPrimary: images.length === 0,
      });
    }
  }

  const project = await Project.create({
    title,
    slug,
    category,
    description,
    fullDetails: fullDetails || "",
    location: location || "",
    area: area || "",
    budget: budget || "",
    style: style || "Modern",
    completionYear: completionYear ? Number(completionYear) : new Date().getFullYear(),
    videoUrl: videoUrl || "",
    highlights: parseArrayField(highlights),
    images,
    featured: parseBoolean(featured, false),
    showOnHome: parseBoolean(showOnHome, false),
    status: status === "draft" ? "draft" : "published",
    createdBy: req.user._id,
  });

  res.status(201).json({
    success: true,
    message: "Project created successfully.",
    project,
  });
});

export const updateProject = asyncHandler(async (req, res, next) => {
  const project = await Project.findById(req.params.id);
  if (!project) {
    return next(new AppError("Project not found.", 404));
  }

  const {
    title,
    slug: customSlug,
    category,
    description,
    fullDetails,
    location,
    area,
    budget,
    style,
    completionYear,
    videoUrl,
    highlights,
    featured,
    showOnHome,
    status,
    imageUrls,
  } = req.body;

  if (title !== undefined) project.title = title;
  if (customSlug !== undefined && customSlug.trim()) {
    const newSlug = slugify(customSlug);
    const conflict = await Project.findOne({ slug: newSlug, _id: { $ne: project._id } });
    if (!conflict) project.slug = newSlug;
  }
  if (category !== undefined) project.category = category;
  if (description !== undefined) project.description = description;
  if (fullDetails !== undefined) project.fullDetails = fullDetails;
  if (location !== undefined) project.location = location;
  if (area !== undefined) project.area = area;
  if (budget !== undefined) project.budget = budget;
  if (style !== undefined) project.style = style;
  if (completionYear !== undefined && completionYear !== "") {
    project.completionYear = Number(completionYear);
  }
  if (videoUrl !== undefined) project.videoUrl = videoUrl;
  if (highlights !== undefined) project.highlights = parseArrayField(highlights);
  if (featured !== undefined) project.featured = parseBoolean(featured, project.featured);
  if (showOnHome !== undefined) {
    project.showOnHome = parseBoolean(showOnHome, project.showOnHome);
  }
  if (status !== undefined && ["published", "draft"].includes(status)) {
    project.status = status;
  }

  const baseUrl = getBaseUrl(req);
  if (Array.isArray(req.files) && req.files.length > 0) {
    for (const file of req.files) {
      const uploaded = await uploadFile(file, "projects", baseUrl);
      project.images.push({
        url: uploaded.url,
        publicId: uploaded.publicId,
        caption: project.title,
        isPrimary: project.images.length === 0,
      });
    }
  }

  if (imageUrls !== undefined) {
    const newUrls = parseArrayField(imageUrls);
    for (const url of newUrls) {
      if (/^(https?:\/\/|\/)/.test(url) && !project.images.some((img) => img.url === url)) {
        project.images.push({
          url: url.trim(),
          publicId: "",
          caption: project.title,
          isPrimary: project.images.length === 0,
        });
      }
    }
  }

  await project.save();

  res.status(200).json({
    success: true,
    message: "Project updated successfully.",
    project,
  });
});

export const deleteProjectImage = asyncHandler(async (req, res, next) => {
  const { id, imageId } = req.params;
  const project = await Project.findById(id);
  if (!project) {
    return next(new AppError("Project not found.", 404));
  }

  const image = project.images.id(imageId);
  if (!image) {
    return next(new AppError("Image not found on this project.", 404));
  }

  await deleteFile(image.publicId);
  image.deleteOne();

  if (project.images.length > 0 && !project.images.some((img) => img.isPrimary)) {
    project.images[0].isPrimary = true;
  }

  await project.save();

  res.status(200).json({
    success: true,
    message: "Image removed from project.",
    project,
  });
});

export const deleteProject = asyncHandler(async (req, res, next) => {
  const project = await Project.findById(req.params.id);
  if (!project) {
    return next(new AppError("Project not found.", 404));
  }

  for (const img of project.images) {
    if (img.publicId) {
      await deleteFile(img.publicId);
    }
  }

  await project.deleteOne();

  res.status(200).json({
    success: true,
    message: "Project deleted successfully.",
  });
});
