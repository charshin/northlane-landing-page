import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  /** First line, in medium weight. */
  title: string;
  /** Second line, in light weight. */
  titleLight?: string;
  description?: ReactNode;
  /** Buttons or links, placed at the bottom right from tablet up. */
  action?: ReactNode;
  /** Heading id, for the section's `aria-labelledby`. */
  id?: string;
  /** Use `1` once per page, for the hero. */
  level?: 1 | 2;
  className?: string;
};

export function SectionHeading({
  title,
  titleLight,
  description,
  action,
  id,
  level = 2,
  className,
}: SectionHeadingProps) {
  const Heading = level === 1 ? "h1" : "h2";

  return (
    <div
      className={cn(
        "flex flex-col gap-4 md:flex-row md:items-end md:justify-between",
        // The hero title is on screen at load, so it never waits for an effect.
        level === 2 && "reveal",
        className,
      )}
    >
      <div>
        <Heading id={id} className={level === 1 ? "type-display" : "type-heading"}>
          {title}
          {titleLight && (
            <>
              {" "}
              <span className="block font-light">{titleLight}</span>
            </>
          )}
        </Heading>
        {description && (
          <p className="type-lead mt-4 max-w-xl text-muted-foreground md:mt-6">
            {description}
          </p>
        )}
      </div>
      {action && <div className="flex shrink-0 items-center gap-3">{action}</div>}
    </div>
  );
}
