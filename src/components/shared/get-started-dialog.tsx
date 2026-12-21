"use client";

import {
  ArrowRightIcon,
  CircleUserIcon,
  CodeIcon,
  LandmarkIcon,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import { pillStyle } from "@/components/shared/pill-link";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { audiences, type AudienceId } from "@/content/get-started";
import { cn } from "@/lib/utils";

const icons: Record<AudienceId, LucideIcon> = {
  institution: LandmarkIcon,
  user: CircleUserIcon,
  developer: CodeIcon,
};

/** The hero button and the dialog it opens. Closes when a link is chosen. */
export function GetStartedDialog({ label, className }: { label: string; className?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className={cn(pillStyle({ variant: "solid" }), "pr-2", className)}>
        {label}
        <span className="flex size-8 items-center justify-center rounded-full bg-background text-foreground">
          <ArrowRightIcon className="size-4" aria-hidden="true" />
        </span>
      </DialogTrigger>
      <DialogContent className="max-h-[calc(100svh-2rem)] gap-6 overflow-y-auto p-4 sm:max-w-3xl md:gap-10 md:p-10">
        <DialogTitle>
          {/* A span, because the title's own text size would override this one. */}
          <span className="type-heading">{label}</span>
        </DialogTitle>
        <Tabs defaultValue={audiences[0].id} className="gap-4 md:gap-6">
          <TabsList className="grid w-full grid-cols-3 gap-1 bg-transparent p-0 group-data-horizontal/tabs:h-auto">
            {audiences.map(({ id, label }) => {
              const Icon = icons[id];
              return (
                <TabsTrigger
                  key={id}
                  value={id}
                  className="h-auto flex-col items-start gap-3 rounded-xl bg-muted p-3 text-base md:gap-10 md:p-6 md:text-2xl dark:data-active:bg-primary dark:data-active:text-primary-foreground dark:data-active:hover:text-primary-foreground"
                >
                  <Icon className="size-5 md:size-8" strokeWidth={1.5} aria-hidden="true" />
                  {label}
                </TabsTrigger>
              );
            })}
          </TabsList>
          {audiences.map(({ id, links }) => (
            <TabsContent key={id} value={id}>
              <ol className="divide-y">
                {links.map((link, index) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-center gap-4 rounded-lg px-1 py-4 text-base text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring md:px-4 md:text-lg"
                    >
                      <span className="flex size-7 items-center justify-center rounded-full bg-muted text-sm">
                        {index + 1}
                      </span>
                      {link.label}
                      <ArrowRightIcon className="ml-auto size-4" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ol>
            </TabsContent>
          ))}
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
