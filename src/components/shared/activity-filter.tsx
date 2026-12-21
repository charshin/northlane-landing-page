"use client";

import {
  BriefcaseBusinessIcon,
  ChartColumnIcon,
  CodeIcon,
  LayoutListIcon,
  NetworkIcon,
  SparklesIcon,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import { activity, categoryLabels, type CategoryId } from "@/content/activity";
import { cn } from "@/lib/utils";

const categoryStyles: Record<CategoryId, { Icon: LucideIcon; color: string }> = {
  defi: { Icon: ChartColumnIcon, color: "text-lavender" },
  institutions: { Icon: BriefcaseBusinessIcon, color: "text-green" },
  consumer: { Icon: SparklesIcon, color: "text-lime" },
  developers: { Icon: CodeIcon, color: "text-orange" },
  ecosystem: { Icon: NetworkIcon, color: "text-gold" },
};

const filters: { id: CategoryId | "all"; label: string; Icon: LucideIcon; color: string }[] = [
  { id: "all", label: "All", Icon: LayoutListIcon, color: "text-foreground" },
  ...(Object.keys(categoryStyles) as CategoryId[]).map((id) => ({
    id,
    label: categoryLabels[id],
    ...categoryStyles[id],
  })),
];

/** The updates list with its category buttons. */
export function ActivityFilter() {
  const [active, setActive] = useState<CategoryId | "all">("all");
  const items = activity.filter((item) => active === "all" || item.category === active);

  return (
    <div className="xl:flex xl:border-x">
      <div className="shrink-0 xl:w-[220px] xl:border-r">
        <p className="flex h-16 items-center px-5 font-mono text-sm font-bold uppercase xl:px-6">
          Updates
        </p>
        <p className="hidden h-48 items-end border-t p-6 text-[28px] leading-tight font-medium xl:flex">
          <span>
            <span className="block text-muted-foreground">Explore</span>
            Categories
          </span>
        </p>
        <div
          role="group"
          aria-label="Filter updates by category"
          className="grid grid-cols-3 border-t xl:block xl:divide-y"
        >
          {filters.map(({ id, label, Icon, color }, index) => (
            <button
              key={id}
              type="button"
              aria-pressed={active === id}
              onClick={() => setActive(id)}
              className={cn(
                "flex w-full flex-col items-start gap-2.5 p-3 text-left transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset xl:h-16 xl:flex-row xl:items-center xl:px-5 xl:text-xl",
                index % 3 !== 2 && "max-xl:border-r",
                "max-xl:border-b",
                active === id
                  ? "bg-primary text-primary-foreground xl:shadow-[inset_9px_0_0_-6px_#000]"
                  : "text-muted-foreground hover:bg-muted",
              )}
            >
              <Icon
                className={cn("size-5 shrink-0", active !== id && color)}
                aria-hidden="true"
              />
              {label}
            </button>
          ))}
        </div>
      </div>
      <p aria-live="polite" className="sr-only">
        {`${items.length} updates shown`}
      </p>
      <ol className="min-w-0 flex-1 divide-y">
        {items.map((item, index) => {
          const { Icon, color } = categoryStyles[item.category];
          return (
            <li key={item.title} className="flex gap-4 p-4 xl:h-16 xl:items-center xl:gap-0 xl:p-0">
              <span className="flex shrink-0 justify-center self-stretch xl:w-16 xl:items-center xl:border-r">
                <span className="flex size-7 items-center justify-center rounded-full bg-muted text-sm text-muted-foreground tabular-nums">
                  {index + 1}
                </span>
              </span>
              <span className="min-w-0 flex-1 xl:truncate xl:px-5 xl:text-xl">{item.title}</span>
              <span className="hidden h-full w-[180px] shrink-0 items-center gap-2.5 border-l px-5 font-mono text-sm uppercase xl:flex">
                <Icon className={cn("size-4", color)} aria-hidden="true" />
                {categoryLabels[item.category]}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
