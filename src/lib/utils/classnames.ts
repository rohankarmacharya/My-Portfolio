import { clsx } from "clsx";
import type { ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Joins class names and resolves Tailwind conflicts, so a caller's `className` wins over a
 * component's defaults (`cn("px-4", "px-6")` gives `"px-6"`).
 *
 * If you add a custom `@theme` token that is not a color (a spacing, font-size or radius name),
 * register it with `extendTailwindMerge`, or tailwind-merge cannot tell it from a color.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
