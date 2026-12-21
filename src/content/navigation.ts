/** Ids of the page sections. Every link in this demo points at one of them. */
export type SectionId =
  | "hero"
  | "events"
  | "performance"
  | "activity"
  | "institutions"
  | "news"
  | "videos"
  | "community";

export type NavLink = {
  label: string;
  href: `#${SectionId}`;
};

export type NavMenu = {
  label: string;
  links: (NavLink & { description: string })[];
};

export const navMenus: NavMenu[] = [
  {
    label: "Get Started",
    links: [
      { label: "Wallets", description: "Find a wallet that suits you", href: "#community" },
      { label: "Learn the basics", description: "Short videos for newcomers", href: "#videos" },
      { label: "Meetups", description: "Join an event near you", href: "#events" },
    ],
  },
  {
    label: "Enterprise",
    links: [
      { label: "Case studies", description: "See who builds on the network", href: "#institutions" },
      { label: "Payments", description: "Move money around the clock", href: "#institutions" },
      { label: "Tokenization", description: "Bring real assets online", href: "#institutions" },
      { label: "Network figures", description: "Activity at a glance", href: "#performance" },
    ],
  },
  {
    label: "Products",
    links: [
      { label: "Developer platform", description: "Tools to ship your first app", href: "#community" },
      { label: "Payment tools", description: "Accept and send stablecoins", href: "#institutions" },
      { label: "Agent tools", description: "Let software pay for itself", href: "#activity" },
    ],
  },
  {
    label: "Ecosystem",
    links: [
      { label: "What's happening", description: "Updates from across the network", href: "#activity" },
      { label: "Events", description: "Calls, meetups and conferences", href: "#events" },
      { label: "News", description: "Announcements and deep dives", href: "#news" },
      { label: "Community", description: "Find your way to contribute", href: "#community" },
    ],
  },
];

export const developersLink: NavLink = { label: "Developers", href: "#community" };

export const footerColumns: { heading: string; links: NavLink[] }[] = [
  {
    heading: "Start",
    links: [
      { label: "Overview", href: "#hero" },
      { label: "Wallets", href: "#community" },
      { label: "Learn", href: "#videos" },
      { label: "Staking", href: "#community" },
    ],
  },
  {
    heading: "Build",
    links: [
      { label: "Developer hub", href: "#community" },
      { label: "Quick start", href: "#community" },
      { label: "Templates", href: "#community" },
    ],
  },
  {
    heading: "Enterprise",
    links: [
      { label: "Case studies", href: "#institutions" },
      { label: "Payments", href: "#institutions" },
      { label: "Tokenization", href: "#institutions" },
      { label: "Figures", href: "#performance" },
    ],
  },
  {
    heading: "Products",
    links: [
      { label: "Developer platform", href: "#community" },
      { label: "Payment tools", href: "#institutions" },
      { label: "Agent tools", href: "#activity" },
    ],
  },
  {
    heading: "Ecosystem",
    links: [
      { label: "Network", href: "#performance" },
      { label: "Events", href: "#events" },
      { label: "Community", href: "#community" },
      { label: "News", href: "#news" },
    ],
  },
  {
    heading: "Watch",
    links: [
      { label: "Builder stories", href: "#videos" },
      { label: "Live updates", href: "#activity" },
    ],
  },
];
