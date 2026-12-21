import { Container } from "@/components/shared/container";
import { GradientBackdrop } from "@/components/shared/gradient-backdrop";
import { SectionHeading } from "@/components/shared/section-heading";
import { Wordmark } from "@/components/shared/wordmark";
import { site } from "@/content/site";

// Placeholder until the header and sections are built (plan steps 4-6).
export default function Home() {
  return (
    <main className="relative isolate flex flex-1 flex-col">
      <GradientBackdrop variant="hero" />
      <Container className="flex flex-1 flex-col justify-between gap-16 py-10">
        <Wordmark />
        <SectionHeading
          level={1}
          title="One open network"
          titleLight="for every market."
          description="A fast, shared foundation for payments, trading and digital assets."
        />
        <p className="text-sm text-muted-foreground">{site.notice}</p>
      </Container>
    </main>
  );
}
