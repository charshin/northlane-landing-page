import {
  BlocksIcon,
  CodeIcon,
  CoinsIcon,
  NetworkIcon,
  ShieldCheckIcon,
  type LucideIcon,
} from "lucide-react";
import type { NavLink } from "@/content/navigation";

export const communityLinks: (NavLink & { description: string; Icon: LucideIcon })[] = [
  {
    label: "Run a node",
    description: "Help keep the network quick, open and secure for everyone.",
    href: "#performance",
    Icon: NetworkIcon,
  },
  {
    label: "Stake your tokens",
    description: "Earn rewards while you support a decentralized network.",
    href: "#performance",
    Icon: ShieldCheckIcon,
  },
  {
    label: "Ship something new",
    description: "Bring your next idea to a network that can keep up with it.",
    href: "#videos",
    Icon: BlocksIcon,
  },
  {
    label: "Contribute code",
    description: "Work on open source and get funded through grants.",
    href: "#activity",
    Icon: CodeIcon,
  },
  {
    label: "Bring assets online",
    description: "Make real-world assets easier to trade and reach.",
    href: "#institutions",
    Icon: CoinsIcon,
  },
];
