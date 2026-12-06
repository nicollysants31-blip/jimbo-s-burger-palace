import { describe, expect, it } from "vitest";
import {
  DIRECT_DELIVERY_FEE_CENTS,
  NYC_TAX_RATE,
  computeOrderTotals,
  computeUnitPriceCents,
  contactInquiryInputSchema,
  directOrderInputSchema,
} from "@/lib/order-pricing";

describe("Direct ordering pricing and validation rules", () => {
  it("adds modifier prices accurately onto base item price", () => {
    // Double Palace ($10.95) + Extra Cheese ($1.25) + Make It a Combo ($4.50) = $16.70
    expect(computeUnitPriceCents(1095, ["american-cheese", "make-combo"])).toBe(1670);
  });

  it("charges $0 delivery fee for pickup and $2.99 flat fee for local delivery with NYC 8.875% tax", () => {
    const lines = [{ basePriceCents: 1095, modifierIds: ["american-cheese"], quantity: 2 }];
    // Subtotal = 2 * 1220 = 2440 cents
    const pickup = computeOrderTotals(lines, "pickup");
    expect(pickup.subtotalCents).toBe(2440);
    expect(pickup.taxCents).toBe(Math.round(2440 * NYC_TAX_RATE));
    expect(pickup.deliveryFeeCents).toBe(0);
    expect(pickup.totalCents).toBe(pickup.subtotalCents + pickup.taxCents);

    const delivery = computeOrderTotals(lines, "delivery");
    expect(delivery.deliveryFeeCents).toBe(DIRECT_DELIVERY_FEE_CENTS);
    expect(delivery.totalCents).toBe(delivery.subtotalCents + delivery.taxCents + 299);
  });

  it("requires a NYC street address when delivery is chosen, but allows pickup without address", () => {
    const basePayload = {
      locationId: "willis-bronx",
      customerName: "Marcus Rivera",
      customerPhone: "(718) 555-0199",
      items: [{ itemId: "famous-double-palace", modifierIds: [], quantity: 1, notes: "" }],
    };

    expect(
      directOrderInputSchema.safeParse({ ...basePayload, fulfillmentType: "pickup" }).success,
    ).toBe(true);

    const missingAddr = directOrderInputSchema.safeParse({
      ...basePayload,
      fulfillmentType: "delivery",
      deliveryAddress: "",
    });
    expect(missingAddr.success).toBe(false);

    const validDelivery = directOrderInputSchema.safeParse({
      ...basePayload,
      fulfillmentType: "delivery",
      deliveryAddress: "372 Willis Ave, Bronx, NY 10454",
    });
    expect(validDelivery.success).toBe(true);
  });

  it("validates contact and catering inquiries for required fields and inquiry types", () => {
    expect(
      contactInquiryInputSchema.safeParse({
        name: "Devon Brooks",
        email: "devon@example.com",
        phone: "(718) 555-0144",
        locationId: "willis-bronx",
        inquiryType: "Catering",
        message: "Looking for 40 classic smashed burgers for our Bronx school event.",
      }).success,
    ).toBe(true);

    expect(
      contactInquiryInputSchema.safeParse({
        name: "D",
        email: "not-an-email",
        locationId: "willis-bronx",
        inquiryType: "General",
        message: "Hi",
      }).success,
    ).toBe(false);
  });
});