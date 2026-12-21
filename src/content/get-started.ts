import type { NavLink } from "@/content/navigation";

export type AudienceId = "institution" | "user" | "developer";

export const audiences: { id: AudienceId; label: string; links: NavLink[] }[] = [
  {
    id: "institution",
    label: "Institution",
    links: [
      { label: "Bring assets online", href: "#institutions" },
      { label: "Launch a digital dollar", href: "#institutions" },
      { label: "Review network figures", href: "#performance" },
    ],
  },
  {
    id: "user",
    label: "User",
    links: [
      { label: "Watch the basics", href: "#videos" },
      { label: "Join an event", href: "#events" },
      { label: "Read the latest news", href: "#news" },
    ],
  },
  {
    id: "developer",
    label: "Developer",
    links: [
      { label: "Build your first app", href: "#community" },
      { label: "Follow developer updates", href: "#activity" },
      { label: "Meet other builders", href: "#events" },
    ],
  },
];
