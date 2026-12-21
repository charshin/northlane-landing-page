import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Centres content at the site's 1440px width with responsive side padding. */
export function Container({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[1440px] px-5 md:px-8 xl:px-10", className)}
      {...props}
    />
  );
}
