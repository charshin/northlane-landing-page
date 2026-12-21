import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** One card. Full width on phones; pass `md:` and `xl:` widths. */
export function CarouselItem({ className, ...props }: ComponentProps<"li">) {
  return <li className={cn("w-full shrink-0 snap-start", className)} {...props} />;
}
