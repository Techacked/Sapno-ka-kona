import crypto from "crypto";
import { User } from "../models/User.js";
import { AppError } from "../utils/AppError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { generateToken } from "../middleware/auth.js";
import { sendEmail } from "../config/mailer.js";
import { buildPasswordResetEmail } from "../utils/emailTemplates.js";

export const register = asyncHandler(async (req, res, next) => {
  const { name, email, password, phone } = req.body;

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    return next(new AppError("An account with this email already exists.", 409));
  }

  const user = await User.create({
    name,
    email: email.toLowerCase(),
    password,
    phone: phone || "",
    role: "customer", // Never allow self-registration as admin
  });

  const token = generateToken(user._id, user.role);

  res.status(201).json({
    success: true,
    message: "Account created successfully!",
    token,
    user,
  });
});

export const login = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email: email.toLowerCase() }).select("+password");
  if (!user || !(await user.comparePassword(password))) {
    return next(new AppError("Invalid email or password.", 401));
  }

  if (!user.isActive) {
    return next(new AppError("Your account has been deactivated. Contact support.", 403));
  }

  const token = generateToken(user._id, user.role);

  res.status(200).json({
    success: true,
    message: "Login successful!",
    token,
    user,
  });
});

export const getMe = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    user: req.user,
  });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const { name, phone, address, city } = req.body;

  const user = await User.findByIdAndUpdate(
    req.user._id,
    {
      ...(name !== undefined ? { name } : {}),
      ...(phone !== undefined ? { phone } : {}),
      ...(address !== undefined ? { address } : {}),
      ...(city !== undefined ? { city } : {}),
    },
    { new: true, runValidators: true }
  );

  res.status(200).json({
    success: true,
    message: "Profile updated successfully.",
    user,
  });
});

export const changePassword = asyncHandler(async (req, res, next) => {
  const { currentPassword, newPassword } = req.body;

  const user = await User.findById(req.user._id).select("+password");
  if (!user || !(await user.comparePassword(currentPassword))) {
    return next(new AppError("Current password is incorrect.", 400));
  }

  user.password = newPassword;
  await user.save();

  const token = generateToken(user._id, user.role);
  res.status(200).json({
    success: true,
    message: "Password updated successfully.",
    token,
  });
});

export const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email: email.toLowerCase() });

  // Always respond with generic success to prevent email enumeration
  if (!user) {
    return res.status(200).json({
      success: true,
      message: "If an account exists for that email, a password reset link has been sent.",
    });
  }

  const rawToken = user.createPasswordResetToken();
  await user.save({ validateBeforeSave: false });

  const clientUrl = (process.env.CLIENT_URL || "http://localhost:8080").replace(/\/$/, "");
  const resetUrl = `${clientUrl}/reset-password/${rawToken}`;

  const emailContent = buildPasswordResetEmail(user.name, resetUrl);
  const emailResult = await sendEmail({ to: user.email, ...emailContent });

  res.status(200).json({
    success: true,
    message: "If an account exists for that email, a password reset link has been sent.",
    ...(process.env.NODE_ENV === "development" && !emailResult.sent
      ? { devResetUrl: resetUrl }
      : {}),
  });
});

export const resetPassword = asyncHandler(async (req, res, next) => {
  const { token } = req.params;
  const { password } = req.body;

  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpires: { $gt: new Date() },
  }).select("+resetPasswordToken +resetPasswordExpires");

  if (!user) {
    return next(new AppError("Reset token is invalid or has expired.", 400));
  }

  user.password = password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;
  await user.save();

  const authToken = generateToken(user._id, user.role);
  res.status(200).json({
    success: true,
    message: "Password reset successful. You are now logged in.",
    token: authToken,
    user,
  });
});
