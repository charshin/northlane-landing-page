/** Fictional companies. `className` gives each name its own logo-like look. */
export type Partner = { name: string; className: string };

const partner = {
  ostrapay: { name: "ostrapay", className: "font-bold tracking-tighter text-gold" },
  veymont: { name: "VEYMONT", className: "font-serif tracking-[0.18em]" },
  quillbank: { name: "Quillbank", className: "font-semibold italic text-blue" },
  kelmora: { name: "KELMORA", className: "font-mono font-medium tracking-tight text-green" },
  trinvale: { name: "trinvale", className: "font-light tracking-wide text-lavender" },
  dawnledger: { name: "DawnLedger", className: "font-bold tracking-tight text-orange" },
  harrowgate: { name: "Harrowgate & Lyle", className: "font-serif" },
  norbrook: { name: "NORBROOK", className: "font-bold tracking-widest" },
  selwick: { name: "selwick", className: "font-mono text-lime" },
  ardenfold: { name: "Ardenfold", className: "font-medium tracking-tight" },
  pellworth: { name: "PELLWORTH", className: "font-serif tracking-[0.25em]" },
} satisfies Record<string, Partner>;

export const heroPartners: Partner[] = [
  partner.ostrapay,
  partner.veymont,
  partner.quillbank,
  partner.kelmora,
  partner.trinvale,
  partner.dawnledger,
];

export const fundPartners: Partner[] = [
  partner.harrowgate,
  partner.norbrook,
  partner.selwick,
  partner.ardenfold,
  partner.pellworth,
];

export const institutions: { partner: Partner; value: string; label: string }[] = [
  { partner: partner.ostrapay, value: "OSTD", label: "Stablecoin launched this year" },
  { partner: partner.quillbank, value: "Millions", label: "Settled every day" },
  { partner: partner.kelmora, value: "KMUSD", label: "Dollar token in circulation" },
  { partner: partner.veymont, value: "12%", label: "Monthly growth in fund assets" },
  { partner: partner.trinvale, value: "$9B", label: "In regulated assets" },
  { partner: partner.dawnledger, value: "$1.1B", label: "Traded on a typical day" },
];
