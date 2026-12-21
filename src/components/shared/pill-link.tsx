import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const pillStyle = cva(
  "inline-flex items-center justify-center gap-3 rounded-full font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring",
  {
    variants: {
      variant: {
        solid: "bg-primary text-primary-foreground hover:bg-primary/90",
        outline: "border border-border-strong hover:bg-muted",
        inverse: "bg-background text-foreground hover:bg-background/85",
      },
      size: {
        sm: "h-8 px-4 text-sm",
        lg: "h-12 px-5 text-base md:text-lg",
      },
    },
    defaultVariants: { variant: "outline", size: "lg" },
  },
);

/** A link styled as a rounded button. */
export function PillLink({
  className,
  variant,
  size,
  ...props
}: ComponentProps<"a"> & VariantProps<typeof pillStyle>) {
  return <a className={cn(pillStyle({ variant, size }), className)} {...props} />;
}
