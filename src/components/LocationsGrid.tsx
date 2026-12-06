import { useNavigate, useRouterState } from "@tanstack/react-router";
import { Check, Clock, ExternalLink, MapPin, Phone } from "lucide-react";
import { LOCATIONS, type BranchLocation } from "@/data/jimbos";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart-context";

interface LocationsGridProps {
  onSelectBranch?: (loc: BranchLocation) => void;
}

export function LocationsGrid({ onSelectBranch }: LocationsGridProps) {
  const { locationId, setLocationId } = useCart();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const handleOrderHere = (loc: BranchLocation) => {
    setLocationId(loc.id);
    onSelectBranch?.(loc);
    if (pathname === "/") {
      document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
    } else {
      void navigate({ to: "/", hash: "menu" });
    }
  };

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {LOCATIONS.map((loc) => {
        const isSelected = loc.id === locationId;
        return (
          <article
            key={loc.id}
            className={
              isSelected
                ? "diner-card flex flex-col justify-between p-6 ring-2 ring-primary"
                : "diner-card flex flex-col justify-between p-6 transition-shadow hover:shadow-md"
            }
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-xs font-bold tracking-wider text-primary uppercase">
                    {loc.borough}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold uppercase text-foreground">
                    {loc.shortName}
                  </h3>
                </div>
                {isSelected && (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary">
                    <Check className="h-3.5 w-3.5" /> Selected
                  </span>
                )}
              </div>

              <p className="text-sm font-medium text-foreground/85">{loc.highlight}</p>

              <div className="space-y-2.5 text-sm text-muted-foreground">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>
                    {loc.address}
                    <br />
                    {loc.cityStateZip}
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-diner-amber" />
                  <span>
                    {loc.hoursWeekday}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-primary" />
                  {loc.phoneHref ? <a
                    href={loc.phoneHref}
                    className="font-semibold text-foreground underline-offset-4 hover:text-primary hover:underline"
                  >
                    {loc.phoneDisplay}
                  </a> : <span>{loc.phoneDisplay}</span>}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2.5 pt-4 border-t border-border/70">
              <Button
                type="button"
                variant={isSelected ? "default" : "amber"}
                className="w-full"
                onClick={() => handleOrderHere(loc)}
              >
                {isSelected ? "Order From This Branch" : "Select & Order Direct"}
              </Button>
              <div className="grid grid-cols-2 gap-2">
                {loc.phoneHref && <Button variant="outline" size="sm" asChild>
                  <a href={loc.phoneHref}>
                    <Phone className="h-3.5 w-3.5" /> Call Now
                  </a>
                </Button>}
                {loc.mapsUrl && <Button variant="outline" size="sm" asChild>
                  <a href={loc.mapsUrl} target="_blank" rel="noreferrer">
                    Directions <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </Button>}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}