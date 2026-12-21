import { ActivityFilter } from "@/components/shared/activity-filter";
import { Container } from "@/components/shared/container";
import { PillLink } from "@/components/shared/pill-link";
import { SectionHeading } from "@/components/shared/section-heading";
import { headings } from "@/content/headings";

export function Activity() {
  return (
    <section id="activity" aria-labelledby="activity-title" className="border-b py-10">
      <Container>
        <SectionHeading
          id="activity-title"
          {...headings.activity}
          action={<PillLink href="#news">View all</PillLink>}
        />
      </Container>
      <div className="reveal mt-10 border-y xl:mt-16">
        <Container className="max-xl:px-0 md:max-xl:px-0">
          <ActivityFilter />
        </Container>
      </div>
    </section>
  );
}
