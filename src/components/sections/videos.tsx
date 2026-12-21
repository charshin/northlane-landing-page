import { PlayIcon } from "lucide-react";
import { CardImage } from "@/components/shared/card-image";
import { Carousel } from "@/components/shared/carousel";
import { CarouselItem } from "@/components/shared/carousel-item";
import { SectionHeading } from "@/components/shared/section-heading";
import { headings } from "@/content/headings";
import { videos } from "@/content/videos";

/** Poster cards only: the demo has no video files to play. */
export function Videos() {
  return (
    <section id="videos" aria-labelledby="videos-title" className="py-10">
      <Carousel
        label="Videos"
        header={<SectionHeading id="videos-title" {...headings.videos} />}
      >
        {videos.map((video) => (
          <CarouselItem key={video.title} className="md:w-[700px] xl:w-[800px]">
            <div className="relative">
              <CardImage kind="video" src={video.image} className="aspect-video rounded-xl" />
              <span className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-black/60 px-3 py-1.5 text-sm md:bottom-6 md:left-6">
                <PlayIcon className="size-4" aria-hidden="true" />
                {video.length}
              </span>
            </div>
            <h3 className="mt-4 text-xl font-medium md:mt-6 md:text-3xl">{video.title}</h3>
          </CarouselItem>
        ))}
      </Carousel>
    </section>
  );
}
