import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/** Placeholder brand: two lanes meeting at a north point, plus the site name. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-lg font-semibold tracking-tight",
        className,
      )}
    >
      <svg viewBox="0 0 24 24" className="size-[1.2em]" aria-hidden="true">
        <path d="M11 2v13L3 22z" className="fill-lavender" />
        <path d="M13 2v13l8 7z" className="fill-green" />
      </svg>
      {site.name}
    </span>
  );
}
