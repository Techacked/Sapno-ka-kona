import { AppError } from "../utils/AppError.js";

export const validate = (schema, target = "body") => (req, _res, next) => {
  const result = schema.safeParse(req[target]);
  if (!result.success) {
    const formatted = result.error.errors.map((e) => ({
      field: e.path.join("."),
      message: e.message,
    }));
    return next(
      new AppError(formatted[0]?.message || "Validation failed", 400, formatted)
    );
  }
  req[target] = result.data;
  next();
};
