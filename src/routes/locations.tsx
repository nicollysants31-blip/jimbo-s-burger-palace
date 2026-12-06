import { createFileRoute, Link } from "@tanstack/react-router";
import { LocationsGrid } from "@/components/LocationsGrid";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/locations")({
  head: () => ({
    meta: [
      { title: "Harlem & Bronx Locations & Hours | Jimbo's Hamburger Palace" },
      {
        name: "description",
        content:
          "Find Jimbo's Hamburger Palace branches across the Bronx (Willis Ave 10454 & Burnside Ave 10453) and Harlem (125 Amsterdam Ave). Daily hours, phone numbers, and direct ordering.",
      },
      { property: "og:title", content: "Locations & Hours | Jimbo's Hamburger Palace NYC" },
      {
        property: "og:description",
        content:
          "Visit or order direct from our Bronx (10454, 10453) and Harlem (10027) diner grills.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LocationsPage,
});

function LocationsPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-12">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">
            New York City Neighborhood Grills
          </p>
          <h1 className="font-display text-4xl font-bold uppercase sm:text-6xl">
            Harlem &amp; Bronx Locations
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            It all started back at 125 Amsterdam Ave in Manhattan. From there we expanded to
            Burnside Ave and Willis Ave in the Bronx (10454) — keeping classic NYC neighborhood
            flavors strong every day since 1970.
          </p>
        </div>

        <LocationsGrid />

        <div className="rounded-2xl bg-surface-band p-8 sm:p-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <h2 className="font-display text-2xl font-bold uppercase sm:text-3xl">
              Need Group Catering From Your Local Branch?
            </h2>
            <p className="text-sm text-muted-foreground">
              Send your event details directly to our Harlem or Bronx kitchen managers.
            </p>
          </div>
          <Button size="lg" asChild>
            <Link to="/contact" search={{ type: "Catering" }}>
              Request Catering Quote
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}