import { Container } from "@/components/shared/container";
import { GradientBackdrop } from "@/components/shared/gradient-backdrop";
import { SectionHeading } from "@/components/shared/section-heading";
import { communityLinks } from "@/content/community";
import { headings } from "@/content/headings";

export function Community() {
  return (
    <section id="community" aria-labelledby="community-title" className="px-2 py-10">
      <div className="relative isolate mx-auto max-w-[1828px] overflow-clip rounded-xl bg-card">
        <GradientBackdrop variant="horizon" />
        <GlobeLines />
        <Container className="pt-10 pb-28">
          <div className="xl:flex xl:items-center xl:justify-between">
            <SectionHeading
              id="community-title"
              title={headings.community.title}
              titleLight={headings.community.titleLight}
            />
            <p className="type-lead relative mt-4 xl:mt-0 xl:max-w-[40%] xl:py-3 xl:pl-6">
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 hidden w-px bg-linear-to-b from-[#d884f0] to-[#44eba6] xl:block"
              />
              {headings.community.description}
            </p>
          </div>
          <ul className="reveal mt-10 grid gap-1 md:grid-cols-2 xl:grid-cols-3">
            {communityLinks.map(({ Icon, ...link }) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="flex h-full gap-3 rounded-xl bg-secondary px-4 py-5 backdrop-blur-md transition-colors outline-none hover:bg-border-strong focus-visible:ring-3 focus-visible:ring-ring md:flex-col md:gap-12 md:px-6 md:py-8"
                >
                  <Icon className="size-5 shrink-0 md:size-9" strokeWidth={1.5} aria-hidden="true" />
                  <span>
                    <span className="block font-medium xl:text-2xl">{link.label}</span>
                    <span className="mt-1 block text-sm text-foreground/70 xl:text-lg">
                      {link.description}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}

const meridians = [120, 340, 560, 780, 1000];
const parallels = [620, 700, 800, 930];

/** The top of a globe, drawn as static ellipses and faded towards the top. */
function GlobeLines() {
  return (
    <svg
      viewBox="0 0 1828 790"
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 left-[-20%] -z-10 w-[140%] mask-t-from-0% md:left-[-10%] md:w-[120%] xl:left-0 xl:w-full"
    >
      <g fill="none" stroke="currentColor" strokeOpacity="0.35">
        {meridians.map((rx) => (
          <ellipse key={rx} cx="914" cy="1080" rx={rx} ry="640" />
        ))}
        {parallels.map((cy, index) => (
          <ellipse key={cy} cx="914" cy={cy - 60} rx={560 + index * 170} ry={90 + index * 30} />
        ))}
      </g>
    </svg>
  );
}
