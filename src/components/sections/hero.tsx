import { ArrowRightIcon } from "lucide-react";
import { Container } from "@/components/shared/container";
import { GradientBackdrop } from "@/components/shared/gradient-backdrop";
import { PillLink } from "@/components/shared/pill-link";
import { SectionHeading } from "@/components/shared/section-heading";
import { hero } from "@/content/hero";

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      // One screen tall, minus the header.
      className="relative isolate flex min-h-[calc(100svh-57px)] border-b"
    >
      <GradientBackdrop variant="hero" />
      <Container className="flex flex-col justify-between gap-14 pt-12 md:pb-8 xl:pt-[clamp(3rem,18svh,165px)] xl:pb-10">
        <div>
          <SectionHeading
            id="hero-title"
            level={1}
            title={hero.title}
            titleLight={hero.titleLight}
            description={hero.description}
          />
          <PillLink href={hero.cta.href} variant="solid" className="mt-10 pr-2 md:mt-12">
            {hero.cta.label}
            <span className="flex size-8 items-center justify-center rounded-full bg-background text-foreground">
              <ArrowRightIcon className="size-4" aria-hidden="true" />
            </span>
          </PillLink>
        </div>
        <Promo />
      </Container>
    </section>
  );
}

function Promo() {
  const { title, description, link } = hero.promo;

  return (
    <aside
      aria-label="Announcement"
      className="-mx-5 grid grid-cols-[auto_1fr] gap-x-3 gap-y-3 bg-[#dfcdf5] p-2 text-background md:mx-0 md:w-[504px] md:gap-x-5 md:rounded-xl"
    >
      <div
        aria-hidden="true"
        className="size-[74px] rounded-lg bg-card bg-[radial-gradient(circle_at_30%_25%,var(--lavender),transparent_45%),radial-gradient(circle_at_75%_80%,var(--green),transparent_45%)] md:row-span-2 md:size-[153px]"
      />
      <div className="md:pt-1.5 md:pr-2">
        <p className="font-medium md:text-lg">{title}</p>
        <p className="text-sm text-background/70 md:text-base">{description}</p>
      </div>
      <PillLink
        href={link.href}
        variant="inverse"
        size="sm"
        className="col-span-2 md:col-span-1 md:col-start-2 md:self-end md:justify-self-start"
      >
        {link.label}
      </PillLink>
    </aside>
  );
}
