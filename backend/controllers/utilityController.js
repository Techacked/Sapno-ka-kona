import { Service } from "../models/Service.js";
import { Project } from "../models/Project.js";
import { AppError } from "../utils/AppError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const BASE_RATES = {
  "Living Room": 1500,
  Bedroom: 1200,
  Kitchen: 2000,
  Office: 1800,
  "Dining Room": 1300,
};

const STYLE_MULTIPLIERS = {
  Modern: 1.2,
  Contemporary: 1.3,
  Classic: 1.1,
  Minimalist: 1.0,
  Luxury: 1.5,
};

export const calculateEstimate = asyncHandler(async (req, res, next) => {
  const { roomType, area, style } = req.body;
  const areaNum = Number(area);

  if (!roomType || !style || !Number.isFinite(areaNum) || areaNum <= 0 || areaNum > 100000) {
    return next(new AppError("Please enter valid room type, style, and area (sq. ft.).", 400));
  }

  const baseRate = BASE_RATES[roomType] || 1500;
  const styleMultiplier = STYLE_MULTIPLIERS[style] || 1.0;
  const estimatedCost = Math.round(baseRate * areaNum * styleMultiplier);

  res.status(200).json({
    success: true,
    estimate: {
      roomType,
      area: areaNum,
      style,
      baseRate,
      styleMultiplier,
      estimatedCost,
      currency: "INR",
    },
  });
});

export const handleChatMessage = asyncHandler(async (req, res) => {
  const message = String(req.body?.message || "").trim();
  const lower = message.toLowerCase();

  let reply =
    "I can help you explore our services, view our portfolio, calculate an instant estimate, or book a design consultation!";
  let action = null;

  if (/(portfolio|project|work|gallery|living|kitchen|decor|office)/.test(lower)) {
    const projects = await Project.find({ status: "published" })
      .sort({ showOnHome: -1, createdAt: -1 })
      .limit(4)
      .select("title category slug");
    const list = projects.map((p) => `${p.title} (${p.category})`).join(", ");
    reply = list
      ? `We currently showcase ${projects.length}+ featured projects including: ${list}. Visit the Portfolio section to explore details and galleries!`
      : "Explore our Portfolio section to see our latest residential, kitchen, office, and decor projects.";
    action = { label: "Explore Portfolio", section: "portfolio" };
  } else if (/(price|cost|budget|estimate|calculator|rate|charge)/.test(lower)) {
    reply =
      "Our estimates start from ₹1,200/sq. ft. (Bedroom), ₹1,300 (Dining), ₹1,500 (Living Room), ₹1,800 (Office), and ₹2,000 (Kitchen) depending on your style (Minimalist to Luxury). Try our Price Calculator for an instant quote!";
    action = { label: "Open Calculator", section: "calculator" };
  } else if (/(book|consult|appoint|schedule|meeting|call|contact)/.test(lower)) {
    reply =
      "You can book a free design consultation directly using our Booking Form, or call us at +91 9821713659 (info@sapnonkakona.com).";
    action = { label: "Book Consultation", section: "booking" };
  } else if (/(service|offer|renovat|modular|space|360)/.test(lower)) {
    const services = await Service.find({ isActive: true })
      .sort({ order: 1 })
      .select("title");
    const names = services.map((s) => s.title).join(", ");
    reply = `Sapnon Ka Kona offers: ${names || "Home Interiors, Modular Kitchens, Office Design, Renovation, Space Planning, and 360° Visible Design"}.`;
    action = { label: "View Services", section: "services" };
  } else if (/(hi|hello|hey|namaste)/.test(lower)) {
    reply =
      "Hello! Welcome to Sapnon Ka Kona. Ask me about our services, portfolio, pricing estimates, or booking a consultation.";
  }

  res.status(200).json({
    success: true,
    reply,
    action,
  });
});
