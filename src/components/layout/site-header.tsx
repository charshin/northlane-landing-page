import { DesktopNav } from "@/components/layout/desktop-nav";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Wordmark } from "@/components/shared/wordmark";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-xl">
      <a
        href="#main"
        className="absolute top-2 left-2 z-10 -translate-y-20 rounded-lg bg-primary px-4 py-2 text-primary-foreground focus:translate-y-0"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-14 max-w-[1440px] items-center gap-8 px-4 sm:px-5 xl:px-6">
        <a href="#hero" className="flex h-11 items-center">
          <Wordmark />
        </a>
        <DesktopNav className="hidden flex-none xl:flex" />
        <MobileNav className="ml-auto xl:hidden" />
      </div>
    </header>
  );
}
