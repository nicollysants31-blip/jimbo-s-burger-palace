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
          "Find Jimbo's Hamburger Palace branches across the Bronx (Willis Ave 10454 & Burnside/Jerome 10453) and Harlem (1345 Amsterdam Ave). Confirmed contact details, unconfirmed hours, and demo ordering.",
      },
      { property: "og:title", content: "Locations & Hours | Jimbo's Hamburger Palace NYC" },
      {
        property: "og:description",
        content:
          "Explore Harlem (10027) and Bronx (10454, 10453) location details and demo ordering. Hours to be confirmed.",
      },
      { property: "og:type", content: "website" },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:url", content: "/locations" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/locations" }],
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
            A Harlem &amp; Bronx classic. Find Harlem at 1345 Amsterdam Ave and Burnside/Jerome
            at 1977 Jerome Ave. Willis Ave details and all opening hours are to be confirmed.
          </p>
        </div>

        <LocationsGrid />

        <div className="rounded-2xl bg-surface-band p-8 sm:p-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <h2 className="font-display text-2xl font-bold uppercase sm:text-3xl">
              Need Group Catering From Your Local Branch?
            </h2>
            <p className="text-sm text-muted-foreground">
              Preview a catering inquiry for Harlem or the Bronx. Demo messages are not sent.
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