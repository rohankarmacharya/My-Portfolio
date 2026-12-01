import type { ComponentProps } from "react";

import { cn } from "@/lib/utils/classnames";

export type SectionProps = ComponentProps<"section"> & {
  /** `soft` paints the alternate background band. */
  tone?: "default" | "soft";
  /** Less vertical padding. */
  compact?: boolean;
};

/** A full-width page band with the site's horizontal gutter. Pass `id` to make it a nav anchor. */
export default function Section({ tone = "default", compact = false, className, ...props }: SectionProps) {
  return (
    <section
      className={cn(
        "w-full scroll-mt-(--nav-offset) px-[6%] sm:px-[12%]",
        compact ? "py-20" : "py-24",
        tone === "soft" && "bg-bg-soft",
        className,
      )}
      {...props}
    />
  );
}
