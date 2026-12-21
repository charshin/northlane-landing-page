import { Community } from "@/components/sections/community";
import { Hero } from "@/components/sections/hero";
import { Institutions } from "@/components/sections/institutions";
import { Performance } from "@/components/sections/performance";
import { PartnerStrip } from "@/components/shared/partner-strip";
import { heroPartners } from "@/content/partners";

export default function Home() {
  return (
    <main id="main" className="flex-1">
      <Hero />
      <PartnerStrip
        partners={heroPartners}
        label="Companies on the network"
        className="border-b py-10 xl:py-16"
      />
      <Performance />
      <Institutions />
      <Community />
    </main>
  );
}
