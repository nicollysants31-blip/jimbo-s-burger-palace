import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Flame, Wallet } from "lucide-react";
import shareBurgerAsset from "@/assets/jimbos-burger-share.jpg.asset.json";
import { getRequestOrigin } from "@/lib/origin.functions";
import heroBurgerImg from "@/assets/hero-burger.jpg";
import { Button } from "@/components/ui/button";
import { MenuSection } from "@/components/MenuSection";
import { LocationsGrid } from "@/components/LocationsGrid";
import { ContactInquiryForm } from "@/components/ContactInquiryForm";
import { useCart } from "@/lib/cart-context";

export const Route = createFileRoute("/")({
  loader: async () => ({ origin: await getRequestOrigin() }),
  head: ({ loaderData }) => ({
    meta: [
      { title: "Jimbo's Hamburger Palace | Harlem & Bronx Concept Preview" },
      {
        name: "description",
        content:
          "Explore a concept preview for Jimbo's Hamburger Palace. A Harlem & Bronx classic with burgers, breakfast, and shakes. Online ordering is not live yet.",
      },
      { property: "og:title", content: "Jimbo's Hamburger Palace | Concept Preview" },
      {
        property: "og:description",
        content:
          "A Harlem & Bronx classic. Preview the menu and demo ordering experience; online ordering is not live yet.",
      },
      { property: "og:type", content: "website" },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:url", content: "/" },
      ...(loaderData ? [
        { property: "og:image", content: `${loaderData.origin}${shareBurgerAsset.url}` },
        { name: "twitter:image", content: `${loaderData.origin}${shareBurgerAsset.url}` },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
      ] : []),
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

function HomePage() {
  const { itemCount, setDrawerOpen } = useCart();

  const scrollToMenu = () => {
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleOrderDirect = () => {
    if (itemCount > 0) {
      setDrawerOpen(true);
    } else {
      scrollToMenu();
    }
  };

  return (
    <>
      {/* Full-bleed Hero Section */}
      <section className="relative flex min-h-[78vh] items-center overflow-hidden bg-surface-ink text-surface-ink-foreground">
        <img
          src={heroBurgerImg}
          alt="Jimbo's classic NYC double smashed cheeseburger with crinkle-cut fries"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="hero-scrim absolute inset-0" aria-hidden="true" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
          <div className="max-w-2xl space-y-6">
            <p className="inline-block text-xs font-bold tracking-[0.2em] text-diner-amber uppercase">
              A Harlem &amp; Bronx classic
            </p>
            <h1 className="font-display text-5xl font-bold leading-[0.95] tracking-tight uppercase sm:text-6xl lg:text-7xl">
              Classic NYC Smashed Burgers, Breakfast &amp; Shakes.
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-surface-ink-muted sm:text-lg">
              A Harlem &amp; Bronx classic. Explore a sample menu of burgers, breakfast, and shakes,
              and try a demo pickup or delivery order. Online ordering is not live yet.
            </p>
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Button type="button" variant="hero" size="xl" onClick={handleOrderDirect} className="gap-2">
                Order Direct &amp; Save <ArrowRight className="h-4 w-4" />
              </Button>
              <Button type="button" variant="heroOutline" size="xl" onClick={scrollToMenu}>
                View Full Menu
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Menu & Direct Ordering */}
      <MenuSection />

      {/* Why Order Direct Banner */}
      <section className="bg-surface-ink py-14 text-surface-ink-foreground sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <h2 className="font-display text-3xl font-bold uppercase sm:text-4xl">
                Why Order Direct From Jimbo&apos;s?
              </h2>
              <p className="max-w-xl text-sm text-surface-ink-muted sm:text-base">
                In the live site, orders would go directly to the selected kitchen. This concept
                preview does not send orders or collect payments.
              </p>
            </div>
            <Button type="button" variant="amber" size="lg" onClick={handleOrderDirect}>
              Start Direct Order
            </Button>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="space-y-2 border-t border-surface-ink-foreground/15 pt-5">
              <Clock className="h-6 w-6 text-diner-amber" />
              <h3 className="font-display text-xl font-bold uppercase">Direct Pickup</h3>
              <p className="text-sm leading-relaxed text-surface-ink-muted">
                Preview ordering ahead for pickup. Pickup times and availability are to be confirmed.
              </p>
            </div>
            <div className="space-y-2 border-t border-surface-ink-foreground/15 pt-5">
              <Flame className="h-6 w-6 text-diner-amber" />
              <h3 className="font-display text-xl font-bold uppercase">Fresh Off The Flat-Top</h3>
              <p className="text-sm leading-relaxed text-surface-ink-muted">
                Explore a sample selection of griddle burgers, breakfast platters, and diner shakes.
              </p>
            </div>
            <div className="space-y-2 border-t border-surface-ink-foreground/15 pt-5">
              <Wallet className="h-6 w-6 text-diner-amber" />
              <h3 className="font-display text-xl font-bold uppercase">Zero Inflated App Fees</h3>
              <p className="text-sm leading-relaxed text-surface-ink-muted">
                The demo shows illustrative menu prices and delivery fees. Final pricing is to be confirmed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Locations & Hours Grid */}
      <section id="locations" className="bg-surface-band py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <h2 className="font-display text-4xl font-bold uppercase sm:text-5xl">
                Harlem &amp; Bronx Locations
              </h2>
              <p className="max-w-2xl text-base text-muted-foreground">
                Choose your nearest Jimbo&apos;s grill for direct pickup, local delivery, or call
                the counter straight from your phone.
              </p>
            </div>
            <Button variant="outline" asChild>
              <Link to="/locations">All Branch Details</Link>
            </Button>
          </div>

          <div className="mt-10">
            <LocationsGrid />
          </div>
        </div>
      </section>

      {/* Working Contact & Catering Section */}
      <section id="contact" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="space-y-4 lg:col-span-5">
              <h2 className="font-display text-4xl font-bold uppercase sm:text-5xl">
                Contact &amp; NYC Catering
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                Planning a Bronx office lunch, Harlem block party, or family breakfast spread? Or
                just have feedback for the kitchen? Try the demo inquiry form — messages are not sent.
              </p>
              <div className="space-y-2 pt-2 text-sm text-foreground/85">
                <p>
                  <strong>Group Burger &amp; Chopped Cheese Trays:</strong> Availability and group sizes to be confirmed.
                </p>
                <p>
                  <strong>Morning Pancake &amp; Egg Catering:</strong> Options and availability to be confirmed.
                </p>
              </div>
              <div className="pt-2">
                <Button variant="link" className="px-0 font-semibold" asChild>
                  <Link to="/contact">Open Dedicated Contact &amp; Catering Page &rarr;</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactInquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
