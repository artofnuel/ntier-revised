import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { format } from "date-fns";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-") // Replace spaces with -
    .replace(/[^\w-]+/g, "") // Remove all non-word chars
    .replace(/--+/g, "-"); // Replace multiple - with single -
}

export function formatDate(date, formatStr = "MMMM d, yyyy") {
  if (!date) return "";
  return format(new Date(date), formatStr);
}

export const DOMAINS = [
  "Data & AI Innovation",
  "Healthcare Innovation",
  "Life Sciences",
  "Public Health Systems",
  "Bioinformatics",
  "Global Development Research",
];
