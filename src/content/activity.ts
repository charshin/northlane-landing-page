export type CategoryId = "defi" | "institutions" | "consumer" | "developers" | "ecosystem";

export const categoryLabels: Record<CategoryId, string> = {
  defi: "DeFi",
  institutions: "Institutions",
  consumer: "Consumer",
  developers: "Developers",
  ecosystem: "Ecosystem",
};

export const activity: { title: string; category: CategoryId }[] = [
  { title: "Winter upgrade reaches every node on the network", category: "ecosystem" },
  { title: "Harrowgate & Lyle launches its first tokenized bond fund", category: "institutions" },
  { title: "DawnLedger passes $1B in average daily volume", category: "defi" },
  { title: "Ostrapay adds instant transfers in 12 more countries", category: "consumer" },
  { title: "Version 3 of the developer toolkit cuts build times in half", category: "developers" },
  { title: "Kelmora brings its stablecoin to regional banks", category: "institutions" },
  { title: "Lending vaults open to everyone after a six-month pilot", category: "defi" },
  { title: "Trinvale moves settlement for its money market fund", category: "institutions" },
  { title: "Selwick releases a free testing sandbox", category: "developers" },
  { title: "Community grants fund 60 new projects", category: "ecosystem" },
];
