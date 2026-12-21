import type { Partner } from "@/content/partners";
import { cn } from "@/lib/utils";

type PartnerStripProps = {
  partners: Partner[];
  /** Read out by screen readers. */
  label: string;
  className?: string;
};

/** One row of partner names that scrolls sideways when it doesn't fit. */
export function PartnerStrip({ partners, label, className }: PartnerStripProps) {
  return (
    // Focusable, so keyboard users can scroll the row on small screens.
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      className={cn(
        "overflow-x-auto outline-none [scrollbar-width:none] focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset",
        className,
      )}
    >
      <ul className="mx-auto flex w-max min-w-full max-w-[1440px] items-center justify-between gap-10 px-5 md:gap-6 md:px-8 xl:px-10">
        {partners.map((partner) => (
          <li key={partner.name}>
            <PartnerName partner={partner} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PartnerName({ partner }: { partner: Partner }) {
  return (
    <span className={cn("text-lg whitespace-nowrap xl:text-2xl", partner.className)}>
      {partner.name}
    </span>
  );
}
