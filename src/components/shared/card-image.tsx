import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/utils";

/**
 * How wide each kind of card image is at every breakpoint. The browser uses
 * this to download the smallest file that fits, so keep it in step with the
 * card widths in the matching section.
 */
const sizes = {
  event: "(min-width: 1280px) 456px, (min-width: 768px) 356px, calc(100vw - 40px)",
  // From 1280px the image takes two thirds of the card.
  news: "(min-width: 1440px) 907px, (min-width: 1280px) calc(66.7vw - 53px), (min-width: 768px) 700px, calc(100vw - 40px)",
  video: "(min-width: 1280px) 800px, (min-width: 768px) 700px, calc(100vw - 40px)",
};

type CardImageProps = {
  kind: keyof typeof sizes;
  src: StaticImageData;
  className?: string;
};

/** Decorative card artwork. The card's text carries the meaning. */
export function CardImage({ kind, src, className }: CardImageProps) {
  return (
    <Image
      src={src}
      alt=""
      sizes={sizes[kind]}
      placeholder="blur"
      className={cn("w-full object-cover", className)}
    />
  );
}
