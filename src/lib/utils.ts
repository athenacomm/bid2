import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Simple slug formatting - just use as-is since Supabase slugs don't have % separators
export function formatSlugForUrl(slug: string): string {
  if (!slug) return slug;
  return slug;
}

// Simple slug formatting - just use as-is since Supabase slugs don't have % separators
export function formatSlugForDatabase(slug: string): string {
  if (!slug) return slug;
  return slug;
}
