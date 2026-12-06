import { createFileRoute } from "@tanstack/react-router";
import { ContactInquiryForm, type InquiryType } from "@/components/ContactInquiryForm";
import { LocationsGrid } from "@/components/LocationsGrid";

interface ContactSearch {
  type?: InquiryType;
  location?: string;
}

const VALID_TYPES: InquiryType[] = ["General", "Catering", "Feedback"];

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): ContactSearch => {
    const rawType = typeof search["type"] === "string" ? search["type"] : undefined;
    const rawLocation = typeof search["location"] === "string" ? search["location"] : undefined;
    const result: ContactSearch = {};
    if (rawType && VALID_TYPES.includes(rawType as InquiryType)) {
      result.type = rawType as InquiryType;
    }
    if (rawLocation) {
      result.location = rawLocation;
    }
    return result;
  },
  head: () => ({
    meta: [
      { title: "Contact & Catering | Jimbo's Hamburger Palace NYC" },
      {
        name: "description",
        content:
          "Contact Jimbo's Hamburger Palace in Harlem or the Bronx (10454 & 10453). Concept preview with a demo catering and contact form; messages are not sent.",
      },
      { property: "og:title", content: "Contact & Catering | Jimbo's Hamburger Palace" },
      {
        property: "og:description",
        content:
          "Preview a demo inquiry for our Harlem and Bronx locations. Messages are not sent.",
      },
      { property: "og:type", content: "website" },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:url", content: "/contact" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { type, location } = Route.useSearch();

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-4 lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">
              Harlem &amp; The Bronx Support
            </p>
            <h1 className="font-display text-4xl font-bold uppercase sm:text-6xl">
              Contact &amp; Catering
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground">
              Questions about an order, catering trays for your neighborhood event, or feedback for
              the team? Try the demo form for your chosen branch. Messages are not sent or saved.
            </p>
            <div className="rounded-xl bg-surface-band p-5 space-y-2 text-sm">
              <div className="font-display text-lg font-bold uppercase text-foreground">
                Need Something Immediate?
              </div>
              <p className="text-muted-foreground">
                Call Burnside/Jerome at{" "}
                <a href="tel:+17185637187" className="font-semibold text-primary hover:underline">
                  (718) 563-7187
                </a>{" "}
                or Harlem (Amsterdam Ave) at{" "}
                <a href="tel:+12128658777" className="font-semibold text-primary hover:underline">
                  (212) 865-8777
                </a>
                .
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactInquiryForm
              defaultInquiryType={type ?? "General"}
              defaultLocationId={location ?? "willis-bronx"}
            />
          </div>
        </div>

        <section className="space-y-6">
          <div className="space-y-1.5">
            <h2 className="font-display text-3xl font-bold uppercase sm:text-4xl">
              Our NYC Branches
            </h2>
            <p className="text-sm text-muted-foreground sm:text-base">
              Select any branch below to jump straight into direct pickup or delivery ordering.
            </p>
          </div>
          <LocationsGrid />
        </section>
      </div>
    </div>
  );
}