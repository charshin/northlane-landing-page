import { Container } from "@/components/shared/container";
import { GradientBackdrop } from "@/components/shared/gradient-backdrop";
import { SectionHeading } from "@/components/shared/section-heading";

// Placeholder hero until the sections are built (plan steps 5 and 6).
export default function Home() {
  return (
    <main id="main" className="flex-1">
      <section
        id="hero"
        className="relative isolate flex min-h-[calc(100svh-57px)] items-center border-b"
      >
        <GradientBackdrop variant="hero" />
        <Container className="py-12">
          <SectionHeading
            level={1}
            title="One open network"
            titleLight="for every market."
            description="A fast, shared foundation for payments, trading and digital assets."
          />
        </Container>
      </section>
    </main>
  );
}
