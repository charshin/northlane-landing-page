import type { StaticImageData } from "next/image";
import grants from "@/assets/news/grants.jpg";
import payments from "@/assets/news/payments.jpg";
import research from "@/assets/news/research.jpg";
import upgrade from "@/assets/news/upgrade.jpg";
import type { NavLink } from "@/content/navigation";

export const news: {
  title: string;
  description: string;
  image: StaticImageData;
  link: NavLink;
}[] = [
  {
    title: "Winter network upgrade is live",
    description: "Faster confirmations and lower fees, with no changes needed in your apps.",
    image: upgrade,
    link: { label: "Learn more", href: "#activity" },
  },
  {
    title: "Ostrapay opens in 40 countries",
    description: "Shoppers can now send money across borders in seconds, day or night.",
    image: payments,
    link: { label: "Learn more", href: "#institutions" },
  },
  {
    title: "Inside the new block scheduler",
    description: "A closer look at how the network shares work between machines.",
    image: research,
    link: { label: "Learn more", href: "#performance" },
  },
  {
    title: "Spring grants are open",
    description: "Funding for open source tools, education and public goods.",
    image: grants,
    link: { label: "Learn more", href: "#community" },
  },
];
