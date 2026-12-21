"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";

type CarouselProps = {
  /** Names the scroll area for screen readers. */
  label: string;
  header: ReactNode;
  /** `CarouselItem` elements, rendered on the server. */
  children: ReactNode;
};

/**
 * A row of cards on native scroll snapping, so touch, trackpad and keyboard
 * scrolling work without JavaScript. This component only adds the buttons.
 */
export function Carousel({ label, header, children }: CarouselProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const update = () => {
      // Positions can be fractional, so allow a pixel either way.
      const start = list.scrollLeft <= 1;
      const end = list.scrollLeft + list.clientWidth >= list.scrollWidth - 1;
      setEdges((prev) => (prev.start === start && prev.end === end ? prev : { start, end }));
    };

    // The observer also reports once on start, which sets the first state.
    const observer = new ResizeObserver(update);
    observer.observe(list);
    list.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      list.removeEventListener("scroll", update);
    };
  }, []);

  const step = (direction: 1 | -1) => {
    const list = listRef.current;
    const [first, second] = list?.children ?? [];
    if (!list || !first || !second) return;
    const distance = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    list.scrollBy({ left: direction * distance });
  };

  return (
    <>
      <Container className="flex items-end gap-3">
        <div className="min-w-0 flex-1">{header}</div>
        <div className="hidden gap-2 xl:flex">
          <Button
            variant="outline"
            className="size-12 rounded-full aria-disabled:opacity-40"
            aria-label={`Previous: ${label}`}
            disabled={edges.start}
            focusableWhenDisabled
            onClick={() => step(-1)}
          >
            <ChevronLeftIcon />
          </Button>
          <Button
            variant="outline"
            className="size-12 rounded-full aria-disabled:opacity-40"
            aria-label={`Next: ${label}`}
            disabled={edges.end}
            focusableWhenDisabled
            onClick={() => step(1)}
          >
            <ChevronRightIcon />
          </Button>
        </div>
      </Container>
      {/* The gutter lines the first card up with the page content on any width. */}
      <ul
        ref={listRef}
        aria-label={label}
        tabIndex={0}
        className="reveal mt-8 flex snap-x snap-mandatory scroll-px-(--gutter) gap-2 overflow-x-auto px-(--gutter) outline-none [--gutter:1.25rem] [scrollbar-width:none] focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset motion-safe:scroll-smooth md:[--gutter:2rem] xl:mt-12 xl:[--gutter:max(2.5rem,calc((100vw-1440px)/2+2.5rem))]"
      >
        {children}
      </ul>
    </>
  );
}
