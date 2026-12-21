import { CalendarIcon, MapPinIcon } from "lucide-react";
import { CardImage } from "@/components/shared/card-image";
import { Carousel } from "@/components/shared/carousel";
import { CarouselItem } from "@/components/shared/carousel-item";
import { PillLink } from "@/components/shared/pill-link";
import { SectionHeading } from "@/components/shared/section-heading";
import { events } from "@/content/events";
import { headings } from "@/content/headings";

const dateFormat = new Intl.DateTimeFormat("en", {
  weekday: "short",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

const badgeStyle = "flex items-center gap-1.5 rounded-md bg-muted px-2 py-1.5 text-sm";

export function Events() {
  return (
    <section id="events" aria-labelledby="events-title" className="border-b py-10">
      <Carousel
        label="Events"
        header={
          <SectionHeading
            id="events-title"
            {...headings.events}
            action={<PillLink href="#community">View all</PillLink>}
          />
        }
      >
        {events.map((event) => (
          <CarouselItem key={event.title} className="md:w-[356px] xl:w-[456px]">
            <CardImage kind="event" src={event.image} className="aspect-square rounded-xl" />
            <h3 className="mt-3 text-lg font-medium md:text-xl">{event.title}</h3>
            <div className="mt-2 flex gap-1.5">
              <time dateTime={event.date} className={badgeStyle}>
                <CalendarIcon className="size-4" aria-hidden="true" />
                {dateFormat.format(new Date(event.date))}
              </time>
              <span className={badgeStyle}>
                <MapPinIcon className="size-4" aria-hidden="true" />
                {event.place}
              </span>
            </div>
          </CarouselItem>
        ))}
      </Carousel>
    </section>
  );
}
