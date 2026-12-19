const API_BASE = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, "") || "/api";
const TOKEN_KEY = "skk_auth_token";

export const getToken = () => {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
};

export const setToken = (token: string | null) => {
  try {
    if (token) {
      localStorage.setItem(TOKEN_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_KEY);
    }
  } catch {
    // ignore storage errors
  }
};

export interface ApiErrorShape {
  message: string;
  status: number;
  errors?: { field: string; message: string }[];
}

export async function apiRequest<T = unknown>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  const isFormData = options.body instanceof FormData;

  const headers: Record<string, string> = {
    ...(isFormData ? {} : { "Content-Type": "application/json" }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...((options.headers as Record<string, string>) || {}),
  };

  const url = `${API_BASE}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;
  const response = await fetch(url, { ...options, headers });

  let data: Record<string, unknown> = {};
  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    data = (await response.json()) as Record<string, unknown>;
  }

  if (!response.ok) {
    const err = new Error(
      (data.message as string) || `Request failed (${response.status})`
    ) as Error & ApiErrorShape;
    err.status = response.status;
    err.errors = data.errors as { field: string; message: string }[] | undefined;
    throw err;
  }

  return data as T;
}

export const resolveMediaUrl = (url?: string) => {
  if (!url) return "";
  if (/^https?:\/\//i.test(url) || url.startsWith("/images/")) return url;
  if (url.startsWith("/uploads/")) {
    const base = API_BASE.replace(/\/api$/, "");
    return base ? `${base}${url}` : url;
  }
  return url;
};

// Shared TypeScript interfaces matching backend schemas
export interface User {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  role: "customer" | "admin";
  isActive: boolean;
  createdAt: string;
}

export interface ProjectImage {
  _id?: string;
  url: string;
  publicId?: string;
  caption?: string;
  isPrimary?: boolean;
}

export interface Project {
  _id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  fullDetails?: string;
  location?: string;
  area?: string;
  budget?: string;
  style?: string;
  completionYear?: number;
  videoUrl?: string;
  highlights?: string[];
  images: ProjectImage[];
  featured: boolean;
  showOnHome: boolean;
  status: "published" | "draft";
  createdAt: string;
}

export interface ServiceProcessStep {
  step: number;
  icon: string;
  title: string;
  text: string;
}

export interface Service {
  _id: string;
  title: string;
  slug: string;
  icon: string;
  description: string;
  details?: string;
  heroEyebrow?: string;
  heroHeadline?: string;
  heroHighlight?: string;
  startingPrice?: string;
  features?: string[];
  processSteps?: ServiceProcessStep[];
  relatedCategory?: string;
  order: number;
  isComingSoon: boolean;
  isActive: boolean;
}

export interface Consultation {
  _id: string;
  name: string;
  email: string;
  phone: string;
  propertyType?: string;
  propertySize?: string;
  location?: string;
  designStyle?: string;
  budgetRange?: string;
  serviceType?: string;
  preferredDate: string;
  preferredTime: string;
  estimatedCost?: number | null;
  message?: string;
  status: "pending" | "confirmed" | "in_progress" | "completed" | "cancelled";
  adminNotes?: string;
  createdAt: string;
}

export interface EnquiryAttachment {
  _id?: string;
  url: string;
  originalName?: string;
  mimeType?: string;
  size?: number;
}

export interface Enquiry {
  _id: string;
  type: "contact" | "newsletter" | "custom_design" | "calculator";
  name?: string;
  email?: string;
  phone?: string;
  contact?: string;
  location?: string;
  budget?: string;
  subject?: string;
  message?: string;
  attachments?: EnquiryAttachment[];
  metadata?: Record<string, unknown>;
  status: "new" | "reviewed" | "replied" | "resolved" | "archived";
  adminReply?: string;
  createdAt: string;
}

export interface Review {
  _id: string;
  name: string;
  email?: string;
  location: string;
  rating: number;
  text: string;
  isApproved: boolean;
  featured: boolean;
  createdAt: string;
}
