import { GaugeIcon, SignalIcon, type LucideIcon } from "lucide-react";

export type Stat = { value: string; label: string };

/** Fixed sample figures. The page shows a note saying they aren't live. */
export const counters: (Stat & { Icon: LucideIcon })[] = [
  { value: "418,250,731,906", label: "Transactions since launch", Icon: SignalIcon },
  { value: "1,340", label: "Processed every second", Icon: GaugeIcon },
];

export const networkStats: Stat[] = [
  { value: "1.8M", label: "Average daily active users" },
  { value: "2.1B", label: "Completed transactions" },
  { value: "$1.2T", label: "Trading volume" },
  { value: "$940M", label: "Earned by apps" },
];
