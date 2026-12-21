import type { StaticImageData } from "next/image";
import founders from "@/assets/videos/founders.jpg";
import lab from "@/assets/videos/lab.jpg";
import market from "@/assets/videos/market.jpg";
import studio from "@/assets/videos/studio.jpg";

export const videos: { title: string; length: string; image: StaticImageData }[] = [
  { title: "Builder Stories: Ostrapay", length: "6 min", image: founders },
  { title: "Builder Stories: Kelmora", length: "8 min", image: market },
  { title: "Builder Stories: Selwick", length: "5 min", image: studio },
  { title: "Builder Stories: DawnLedger", length: "9 min", image: lab },
];
