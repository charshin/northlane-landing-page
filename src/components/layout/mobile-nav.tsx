"use client";

import { MenuIcon } from "lucide-react";
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { developersLink, navMenus } from "@/content/navigation";

/** Slide-in menu for screens below 1280px. Closes when a link is chosen. */
export function MobileNav({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={<Button variant="ghost" className="size-11" />}
        className={className}
        aria-label="Open menu"
      >
        <MenuIcon className="size-5" />
      </SheetTrigger>
      <SheetContent className="overflow-y-auto data-[side=right]:w-full">
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>
        <nav aria-label="Main" className="px-4 pb-8">
          <Accordion>
            {navMenus.map((menu) => (
              <AccordionItem key={menu.label} value={menu.label}>
                <AccordionTrigger className="py-4 text-base hover:no-underline">
                  {menu.label}
                </AccordionTrigger>
                <AccordionContent className="[&_a]:no-underline">
                  <ul>
                    {menu.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          onClick={close}
                          className="block rounded-lg px-3 py-2.5 hover:bg-muted"
                        >
                          <span className="block text-base">{link.label}</span>
                          <span className="block text-muted-foreground">{link.description}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <a
            href={developersLink.href}
            onClick={close}
            className="block border-t py-4 text-base font-medium"
          >
            {developersLink.label}
          </a>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
