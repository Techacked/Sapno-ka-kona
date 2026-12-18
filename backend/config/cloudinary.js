import { v2 as cloudinary } from "cloudinary";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const UPLOADS_DIR = path.resolve(__dirname, "..", "uploads");

export const isCloudinaryConfigured = () =>
  Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET
  );

if (isCloudinaryConfigured()) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
}

export const ensureUploadsDir = async (subDir = "") => {
  const target = subDir ? path.join(UPLOADS_DIR, subDir) : UPLOADS_DIR;
  await fs.mkdir(target, { recursive: true });
  return target;
};

/**
 * Uploads a single Multer file (from memoryStorage) to Cloudinary if configured,
 * otherwise persists it cleanly to backend/uploads/<folder>/ and returns a public URL.
 */
export const uploadFile = async (file, folder = "projects", baseUrl = "") => {
  if (isCloudinaryConfigured()) {
    const isImage = file.mimetype.startsWith("image/");
    const resourceType = isImage
      ? "image"
      : file.mimetype.startsWith("video/")
      ? "video"
      : "raw";

    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: `sapnon-ka-kona/${folder}`,
          resource_type: resourceType,
          use_filename: true,
          unique_filename: true,
        },
        (error, uploaded) => {
          if (error) return reject(error);
          resolve(uploaded);
        }
      );
      stream.end(file.buffer);
    });

    return {
      url: result.secure_url,
      publicId: result.public_id,
      storage: "cloudinary",
      originalName: file.originalname,
      mimeType: file.mimetype,
      size: file.size,
    };
  }

  // Local disk storage fallback (development / self-hosted)
  const dir = await ensureUploadsDir(folder);
  const safeBase = path
    .basename(file.originalname, path.extname(file.originalname))
    .replace(/[^a-zA-Z0-9_-]/g, "_")
    .slice(0, 60);
  const ext = path.extname(file.originalname).toLowerCase();
  const filename = `${Date.now()}-${Math.round(Math.random() * 1e6)}-${safeBase}${ext}`;
  const fullPath = path.join(dir, filename);

  await fs.writeFile(fullPath, file.buffer);

  const relativePath = `/uploads/${folder}/${filename}`;
  return {
    url: baseUrl ? `${baseUrl}${relativePath}` : relativePath,
    publicId: `local:${folder}/${filename}`,
    storage: "local",
    originalName: file.originalname,
    mimeType: file.mimetype,
    size: file.size,
  };
};

export const deleteFile = async (publicId) => {
  if (!publicId) return;

  if (publicId.startsWith("local:")) {
    const rel = publicId.replace(/^local:/, "");
    const target = path.resolve(UPLOADS_DIR, rel);
    if (target.startsWith(UPLOADS_DIR)) {
      await fs.unlink(target).catch(() => {});
    }
    return;
  }

  if (isCloudinaryConfigured()) {
    await cloudinary.uploader.destroy(publicId).catch(() => {});
  }
};

export default cloudinary;
