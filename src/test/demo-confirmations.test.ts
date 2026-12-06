import { describe, expect, it, vi } from "vitest";
import { LOCATIONS, getLocationById } from "@/data/jimbos";
import { createDemoInquiry, createDemoOrder } from "@/lib/demo-confirmations";

describe("Concept preview submission rules", () => {
  it("returns DEMO-1234 without sending an order to any service", () => {
    const network = vi.spyOn(globalThis, "fetch");
    try {
      const receipt = createDemoOrder({
        locationId: "harlem-amsterdam",
        fulfillmentType: "pickup",
        customerName: "Preview Guest",
        customerPhone: "2128658777",
        items: [{ itemId: "famous-double-palace", quantity: 1, modifierIds: [] }],
      });
      expect(receipt.orderNumber).toBe("DEMO-1234");
      expect(receipt.id).toBe("demo-order");
      expect(receipt.totalCents).toBe(1192);
      expect(network).not.toHaveBeenCalled();
    } finally {
      network.mockRestore();
    }
  });

  it("returns a demo inquiry without sending or saving the message", () => {
    const network = vi.spyOn(globalThis, "fetch");
    try {
      const receipt = createDemoInquiry({
        name: "Preview Guest",
        email: "preview@example.com",
        locationId: "burnside-bronx",
        inquiryType: "Catering",
        message: "This is a concept preview catering inquiry.",
      });
      expect(receipt.id).toBe("demo-inquiry");
      expect(receipt.inquiryType).toBe("Catering");
      expect(network).not.toHaveBeenCalled();
    } finally {
      network.mockRestore();
    }
  });

  it("still rejects invalid order and inquiry inputs", () => {
    expect(() => createDemoOrder({ items: [] })).toThrow();
    expect(() => createDemoInquiry({ email: "invalid" })).toThrow();
  });
});

describe("Confirmed and unconfirmed location details", () => {
  it("uses the confirmed Harlem address, phone, and map destination", () => {
    const location = getLocationById("harlem-amsterdam");
    expect(location.address).toBe("1345 Amsterdam Ave");
    expect(location.cityStateZip).toBe("New York, NY 10027");
    expect(location.phoneDisplay).toBe("(212) 865-8777");
    expect(location.phoneHref).toBe("tel:+12128658777");
    expect(location.mapsUrl).toContain("1345+Amsterdam+Ave");
  });

  it("uses the confirmed Burnside/Jerome address, phone, and map destination", () => {
    const location = getLocationById("burnside-bronx");
    expect(location.address).toBe("1977 Jerome Ave");
    expect(location.cityStateZip).toBe("Bronx, NY 10453");
    expect(location.phoneDisplay).toBe("(718) 563-7187");
    expect(location.phoneHref).toBe("tel:+17185637187");
    expect(location.mapsUrl).toContain("1977+Jerome+Ave");
  });

  it("does not expose phone or directions actions for unconfirmed Willis Ave", () => {
    const location = getLocationById("willis-bronx");
    expect(location.address).toBe("Address to be confirmed");
    expect(location.phoneDisplay).toBe("Phone to be confirmed");
    expect(location.phoneHref).toBeNull();
    expect(location.mapsUrl).toBeNull();
  });

  it("marks all branch opening hours unconfirmed", () => {
    expect(LOCATIONS).toHaveLength(3);
    for (const location of LOCATIONS) {
      expect(location.hoursWeekday).toBe("Hours to be confirmed");
      expect(location.hoursWeekend).toBe("Hours to be confirmed");
    }
  });
});