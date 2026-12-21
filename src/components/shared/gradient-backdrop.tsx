import { cn } from "@/lib/utils";
import styles from "./gradient-backdrop.module.css";

type GradientBackdropProps = {
  variant: "hero" | "streaks" | "horizon" | "beam";
  className?: string;
};

/**
 * Decorative CSS background. It fills the nearest positioned ancestor, which
 * should also set `isolate` so the backdrop stays behind its content.
 */
export function GradientBackdrop({ variant, className }: GradientBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden",
        className,
      )}
    >
      <div className={cn(styles.layer, styles[variant])} />
    </div>
  );
}
