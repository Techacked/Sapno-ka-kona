import {
  Home,
  Utensils,
  Briefcase,
  Wrench,
  Layout,
  View,
  Sparkles,
  Palette,
  Building2,
  Lamp,
  Sofa,
  type LucideIcon,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  Home,
  Utensils,
  Briefcase,
  Wrench,
  Layout,
  View,
  Sparkles,
  Palette,
  Building2,
  Lamp,
  Sofa,
};

export const getServiceIcon = (name?: string): LucideIcon => {
  if (!name) return Home;
  return ICON_MAP[name] || Home;
};

export const SERVICE_ICON_NAMES = Object.keys(ICON_MAP);
