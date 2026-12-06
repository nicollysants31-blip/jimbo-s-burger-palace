import { useState } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { MapPin, Menu, ShoppingBag, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart-context";
import { getLocationById } from "@/data/jimbos";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { itemCount, locationId, setDrawerOpen } = useCart();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const currentLocation = getLocationById(locationId);

  const handleMenuJump = () => {
    setMobileOpen(false);
    if (pathname === "/") {
      document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
    } else {
      void navigate({ to: "/", hash: "menu" });
    }
  };

  const handleOrderOnline = () => {
    setMobileOpen(false);
    if (itemCount > 0) {
      setDrawerOpen(true);
    } else {
      handleMenuJump();
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/95 backdrop-blur-md">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 sm:px-6 lg:flex lg:items-center lg:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <Link to="/" className="min-w-0 truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md">
            <BrandMark />
          </Link>
        </div>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          <button
            type="button"
            onClick={handleMenuJump}
            className="cursor-pointer text-sm font-semibold text-foreground/85 transition-colors hover:text-primary"
          >
            Menu
          </button>
          <button
            type="button"
            onClick={handleOrderOnline}
            className="cursor-pointer text-sm font-semibold text-primary transition-colors hover:text-primary/80"
          >
            Order Online
          </button>
          <Link
            to="/locations"
            activeProps={{ className: "text-primary" }}
            className="text-sm font-semibold text-foreground/85 transition-colors hover:text-primary"
          >
            Locations
          </Link>
          <Link
            to="/contact"
            search={{ type: "Catering" }}
            className="text-sm font-semibold text-foreground/85 transition-colors hover:text-primary"
          >
            Catering
          </Link>
          <Link
            to="/contact"
            activeProps={{ className: "text-primary" }}
            activeOptions={{ exact: true }}
            className="text-sm font-semibold text-foreground/85 transition-colors hover:text-primary"
          >
            Contact
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            to="/locations"
            className="hidden items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground xl:inline-flex"
            title="Change pickup or delivery branch"
          >
            <MapPin className="h-3.5 w-3.5 text-primary" />
            <span>{currentLocation.shortName}</span>
          </Link>

          <Button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="relative shrink-0 gap-2 rounded-full px-4 font-semibold"
            aria-label={`Open order cart with ${itemCount} items`}
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Order Cart</span>
            <span
              data-testid="cart-badge"
              className="inline-flex min-w-5 items-center justify-center rounded-full bg-diner-amber px-1.5 py-0.5 text-xs font-bold leading-none text-diner-amber-foreground"
            >
              {itemCount}
            </span>
          </Button>

          <Button
            type="button"
            variant="outline"
            size="icon"
            className="shrink-0 lg:hidden"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-border bg-card px-4 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={handleMenuJump}
              className="rounded-lg px-3 py-2.5 text-left text-base font-semibold text-foreground hover:bg-secondary"
            >
              Menu
            </button>
            <button
              type="button"
              onClick={handleOrderOnline}
              className="rounded-lg px-3 py-2.5 text-left text-base font-semibold text-primary hover:bg-secondary"
            >
              Order Online Direct
            </button>
            <Link
              to="/locations"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-base font-semibold text-foreground hover:bg-secondary"
            >
              Locations &amp; Hours
            </Link>
            <Link
              to="/contact"
              search={{ type: "Catering" }}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-base font-semibold text-foreground hover:bg-secondary"
            >
              Catering Inquiries
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-base font-semibold text-foreground hover:bg-secondary"
            >
              Contact Us
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}