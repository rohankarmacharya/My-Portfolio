import type { SectionLink } from "@/types/content";

// Page sections in page order. The navbar and footer links read this list. Each `id` matches the
// `id` on that section's element, so anchor links (/#work) keep working.
export const SECTIONS = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "stack", label: "Stack" },
  { id: "journey", label: "Journey" },
  { id: "personal", label: "Personal" },
  { id: "contact", label: "Contact" },
] as const satisfies readonly SectionLink[];
