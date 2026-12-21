import { Container } from "@/components/shared/container";
import { GradientBackdrop } from "@/components/shared/gradient-backdrop";
import { SectionHeading } from "@/components/shared/section-heading";
import { StatBlock } from "@/components/shared/stat-block";
import { counters, networkStats } from "@/content/performance";
import { cn } from "@/lib/utils";

export function Performance() {
  return (
    <section
      id="performance"
      aria-labelledby="performance-title"
      className="overflow-hidden border-b py-10"
    >
      <Container className="flex flex-col gap-12 xl:flex-row xl:justify-between">
        <SectionHeading
          id="performance-title"
          title="A quick, growing"
          titleLight="home for finance"
          description="Activity across the network, from payments to trading. All figures here are sample data, not live numbers."
          className="self-start"
        />
        <div className="relative divide-y xl:w-[35%]">
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-px bg-linear-to-b from-[#d884f0] to-[#44eba6]"
          />
          {counters.map(({ Icon, ...stat }) => (
            <div key={stat.label} className="flex gap-4 px-4 py-5 md:gap-7 md:px-8 xl:py-8">
              <Icon className="mt-1.5 size-5 shrink-0 md:size-7" aria-hidden="true" />
              <StatBlock {...stat} />
            </div>
          ))}
        </div>
      </Container>

      <div className="relative isolate h-72 md:h-80 xl:h-[480px]">
        <GradientBackdrop variant="streaks" />
      </div>

      <Container className="px-0 md:px-0 xl:px-0">
        <div className="grid grid-cols-2 xl:grid-cols-4">
          {networkStats.map((stat, index) => (
            <StatBlock
              key={stat.label}
              {...stat}
              className={cn(
                "border-border px-5 py-5 md:px-8 xl:border-t-0 xl:border-l xl:px-10 xl:first:border-l-0",
                index % 2 === 1 && "border-l",
                index > 1 && "border-t",
              )}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
