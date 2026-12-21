import type { NavLink } from "@/content/navigation";

type Hero = {
  title: string;
  titleLight: string;
  description: string;
  cta: NavLink;
  promo: { title: string; description: string; link: NavLink };
};

export const hero: Hero = {
  title: "One open network",
  titleLight: "for every market.",
  description: "A fast, shared foundation for payments, trading and digital assets.",
  cta: { label: "Get started", href: "#community" },
  promo: {
    title: "Ostrapay + Northlane",
    description: "Ostrapay brings instant cross-border transfers to shoppers in 40 countries.",
    link: { label: "Read the announcement", href: "#news" },
  },
};
