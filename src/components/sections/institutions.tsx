import { Container } from "@/components/shared/container";
import { PartnerName, PartnerStrip } from "@/components/shared/partner-strip";
import { PillLink } from "@/components/shared/pill-link";
import { SectionHeading } from "@/components/shared/section-heading";
import { StatBlock } from "@/components/shared/stat-block";
import { fundPartners, institutions } from "@/content/partners";

export function Institutions() {
  return (
    <section id="institutions" aria-labelledby="institutions-title" className="border-b py-10">
      <Container>
        <SectionHeading
          id="institutions-title"
          title="Banks, funds and fintechs"
          titleLight="are building on Northlane."
          action={<PillLink href="#news">View all</PillLink>}
        />
        <div className="relative isolate mt-10 overflow-hidden rounded-2xl border bg-[radial-gradient(ellipse_60%_40%_at_70%_100%,#3a1466aa,transparent)] xl:mt-16">
          <SlantedLines />
          {/* Every cell draws its right and bottom line; the outer ones are clipped. */}
          <ul className="-mr-px -mb-px grid md:grid-cols-2 xl:grid-cols-4">
            {institutions.map(({ partner, value, label }) => (
              <li
                key={partner.name}
                className="flex min-h-40 flex-col justify-between gap-6 border-r border-b p-5 md:min-h-52 md:p-8 xl:min-h-[360px]"
              >
                <div className="text-center">
                  <PartnerName partner={partner} />
                </div>
                <StatBlock value={value} label={label} />
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <PartnerStrip
        partners={fundPartners}
        label="Funds on the network"
        className="mt-10 xl:mt-16"
      />
    </section>
  );
}

/** Fills the two empty cells of the desktop grid. */
function SlantedLines() {
  return (
    <div
      aria-hidden="true"
      className="absolute -right-40 bottom-0 -z-10 hidden h-[45%] w-[42%] -skew-x-[42deg] bg-[repeating-linear-gradient(to_bottom,#8a5cf633_0_5px,transparent_5px_11px)] mask-l-from-55% xl:block"
    />
  );
}
