import type { SectionId } from "@/content/navigation";

type Heading = { title: string; titleLight?: string; description?: string };

export const headings = {
  events: { title: "Meet in person.", titleLight: "Build connections." },
  performance: {
    title: "A quick, growing",
    titleLight: "home for finance",
    description:
      "Activity across the network, from payments to trading. All figures here are sample data, not live numbers.",
  },
  activity: { title: "What's happening", titleLight: "right now" },
  institutions: { title: "Banks, funds and fintechs", titleLight: "are building on Northlane." },
  news: { title: "Catch up on", titleLight: "the latest news" },
  videos: {
    title: "How we built it",
    description: "Hear from the people shaping the next generation of markets.",
  },
  community: {
    title: "Build together",
    titleLight: "with people worldwide.",
    description: "Builder, creator, operator or fan: there is a place for you to help.",
  },
} satisfies Record<Exclude<SectionId, "hero">, Heading>;
