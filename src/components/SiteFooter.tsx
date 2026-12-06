import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { ExternalLink, Instagram, MapPin, Phone } from "lucide-react";
import { LOCATIONS } from "@/data/jimbos";
import { useCart } from "@/lib/cart-context";

export function SiteFooter() {
  const { setDrawerOpen } = useCart();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const jumpToMenu = () => {
    if (pathname === "/") {
      document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
    } else {
      void navigate({ to: "/", hash: "menu" });
    }
  };

  return (
    <footer className="bg-surface-ink text-surface-ink-foreground">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="font-display text-2xl font-bold tracking-tight uppercase">
              Jimbo&apos;s Hamburger Palace
            </div>
            <p className="text-sm leading-relaxed text-surface-ink-muted">
              Serving Harlem &amp; the Bronx since 1970. Smashed burgers, all-day breakfast
              platters, chopped cheeses, and hand-spun shakes — made your way, every day.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-surface-ink-foreground/20 px-3 py-1.5 text-xs font-medium text-surface-ink-foreground transition-colors hover:border-diner-amber hover:text-diner-amber"
              >
                <Instagram className="h-3.5 w-3.5" />
                Instagram
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-surface-ink-foreground/20 px-3 py-1.5 text-xs font-medium text-surface-ink-foreground transition-colors hover:border-diner-amber hover:text-diner-amber"
              >
                Facebook
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-base font-bold tracking-wider text-diner-amber uppercase">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-surface-ink-muted">
              <li>
                <button type="button" onClick={jumpToMenu} className="cursor-pointer transition-colors hover:text-surface-ink-foreground">
                  Full Menu
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setDrawerOpen(true)} className="cursor-pointer transition-colors hover:text-surface-ink-foreground">
                  Order Direct Online
                </button>
              </li>
              <li>
                <Link to="/locations" className="transition-colors hover:text-surface-ink-foreground">
                  Harlem &amp; Bronx Locations
                </Link>
              </li>
              <li>
                <Link to="/contact" search={{ type: "Catering" }} className="transition-colors hover:text-surface-ink-foreground">
                  Catering &amp; Group Trays
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-surface-ink-foreground">
                  Contact &amp; Feedback
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3 lg:col-span-2">
            <h3 className="font-display text-base font-bold tracking-wider text-diner-amber uppercase">
              NYC Locations &amp; Hours
            </h3>
            <div className="grid gap-4 sm:grid-cols-3">
              {LOCATIONS.map((loc) => (
                <div key={loc.id} className="space-y-1.5 text-xs text-surface-ink-muted">
                  <div className="font-semibold text-surface-ink-foreground">{loc.shortName}</div>
                  <a
                    href={loc.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-start gap-1 hover:text-surface-ink-foreground"
                  >
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-diner-amber" />
                    <span>
                      {loc.address}, {loc.cityStateZip}
                    </span>
                  </a>
                  <a
                    href={loc.phoneHref}
                    className="flex items-center gap-1 font-medium text-surface-ink-foreground hover:text-diner-amber"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-diner-amber" />
                    {loc.phoneDisplay}
                  </a>
                  <p>{loc.hoursWeekday}</p>
                  <p>{loc.hoursWeekend}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-surface-ink-foreground/15 pt-6 text-xs text-surface-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Jimbo&apos;s Hamburger Palace NYC. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-surface-ink-muted/80">Prefer a delivery app? Also listed on:</span>
            <a
              href="https://www.doordash.com/search/store/Jimbo's%20Hamburger%20Palace/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded border border-surface-ink-foreground/20 px-2.5 py-1 text-[11px] font-medium text-surface-ink-muted transition-colors hover:border-surface-ink-foreground/45 hover:text-surface-ink-foreground"
            >
              DoorDash <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href="https://www.ubereats.com/search?q=Jimbo's%20Hamburger%20Palace"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded border border-surface-ink-foreground/20 px-2.5 py-1 text-[11px] font-medium text-surface-ink-muted transition-colors hover:border-surface-ink-foreground/45 hover:text-surface-ink-foreground"
            >
              Uber Eats <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}