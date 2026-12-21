import { CardImage } from "@/components/shared/card-image";
import { Carousel } from "@/components/shared/carousel";
import { CarouselItem } from "@/components/shared/carousel-item";
import { GradientBackdrop } from "@/components/shared/gradient-backdrop";
import { PillLink } from "@/components/shared/pill-link";
import { SectionHeading } from "@/components/shared/section-heading";
import { headings } from "@/content/headings";
import { news } from "@/content/news";

export function News() {
  return (
    <section
      id="news"
      aria-labelledby="news-title"
      className="relative isolate border-b pt-16 pb-10 xl:pt-24"
    >
      {/* Reaches up behind the partner strip above. */}
      <GradientBackdrop variant="beam" className="-top-40 bottom-auto h-96" />
      <Carousel
        label="News"
        header={<SectionHeading id="news-title" {...headings.news} />}
      >
        {news.map((item) => (
          <CarouselItem
            key={item.title}
            className="flex flex-col overflow-hidden rounded-xl bg-card md:w-[700px] xl:w-full xl:flex-row"
          >
            <CardImage kind="news" src={item.image} className="aspect-video xl:w-2/3" />
            <div className="flex flex-1 flex-col gap-4 p-5 md:p-8">
              <h3 className="text-xl font-medium md:text-2xl xl:text-4xl">{item.title}</h3>
              <p className="text-muted-foreground md:text-lg xl:order-last xl:mt-auto xl:border-t xl:pt-8 xl:text-xl">
                {item.description}
              </p>
              <PillLink
                href={item.link.href}
                aria-label={`${item.link.label}: ${item.title}`}
                className="mt-auto xl:mt-2 xl:self-start"
              >
                {item.link.label}
              </PillLink>
            </div>
          </CarouselItem>
        ))}
      </Carousel>
    </section>
  );
}
