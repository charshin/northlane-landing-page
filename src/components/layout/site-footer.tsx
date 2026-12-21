import { Wordmark } from "@/components/shared/wordmark";
import { footerColumns } from "@/content/navigation";
import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-5 pt-16 pb-36 md:px-8 md:pt-20 md:pb-44 xl:px-[72px] xl:pt-24 xl:pb-72">
        <div className="border-b pb-10 md:pb-14">
          <a href="#hero" className="inline-flex">
            <Wordmark className="text-xl" />
          </a>
        </div>

        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-x-6 gap-y-12 pt-10 md:grid-cols-3 md:pt-14 xl:grid-cols-6"
        >
          {footerColumns.map((column) => (
            <div key={column.heading}>
              <h2 className="mb-5 font-mono text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
                {column.heading}
              </h2>
              <ul className="space-y-3 text-sm md:text-[15px]">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-foreground/70 transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="mt-14 space-y-1 border-t pt-6 text-xs text-muted-foreground md:mt-20">
          <p>{site.notice}</p>
          <p>Names, figures and events on this page are fictional sample content.</p>
        </div>
      </div>
      <OutlinedName />
    </footer>
  );
}

/** Oversized outlined site name, cropped by the bottom edge of the page. */
function OutlinedName() {
  return (
    <svg
      viewBox="0 0 1440 165"
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 w-full opacity-50"
    >
      <defs>
        <linearGradient id="footer-name" x1="0" x2="1" y1="0" y2="0">
          <stop className="[stop-color:var(--lavender)]" />
          <stop offset="1" className="[stop-color:var(--green)]" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#footer-name)" fontSize="226" fontWeight="600">
        {[0, 8, 16, 24].map((offset) => (
          <text
            key={offset}
            x={20 + offset}
            y={190 + offset}
            textLength="1376"
            strokeOpacity={1 - offset / 32}
          >
            {site.name.toUpperCase()}
          </text>
        ))}
      </g>
    </svg>
  );
}
