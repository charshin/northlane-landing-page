import type { Stat } from "@/content/performance";

export function StatBlock({ value, label, className }: Stat & { className?: string }) {
  return (
    <div className={className}>
      <p className="text-[28px] leading-tight font-light tabular-nums xl:text-[40px]">
        {value}
      </p>
      <p className="mt-1 font-medium md:text-lg">{label}</p>
    </div>
  );
}
