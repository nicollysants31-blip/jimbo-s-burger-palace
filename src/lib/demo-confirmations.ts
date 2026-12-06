import { getLocationById, getMenuItemById } from "@/data/jimbos";
import {
  computeOrderTotals,
  contactInquiryInputSchema,
  directOrderInputSchema,
} from "@/lib/order-pricing";

// Concept preview: these functions only return in-memory receipts. No persistence or network calls.
export function createDemoOrder(raw: unknown) {
  const data = directOrderInputSchema.parse(raw);
  const location = getLocationById(data.locationId);
  const items = data.items.map((line) => {
    const menuItem = getMenuItemById(line.itemId);
    if (!menuItem) throw new Error("Menu item not found");
    return {
      basePriceCents: menuItem.priceCents,
      modifierIds: line.modifierIds.filter((id) => menuItem.allowedModifiers.includes(id)),
      quantity: line.quantity,
    };
  });
  const totals = computeOrderTotals(items, data.fulfillmentType);
  return {
    id: "demo-order",
    orderNumber: "DEMO-1234",
    locationId: location.id,
    locationName: location.name,
    locationAddress: `${location.address}, ${location.cityStateZip}`,
    locationPhone: location.phoneDisplay,
    fulfillmentType: data.fulfillmentType,
    customerName: data.customerName,
    estimatedMinutes: data.fulfillmentType === "delivery" ? location.deliveryMinutes : location.pickupMinutes,
    subtotalCents: totals.subtotalCents,
    taxCents: totals.taxCents,
    deliveryFeeCents: totals.deliveryFeeCents,
    totalCents: totals.totalCents,
    itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
    createdAt: new Date().toISOString(),
  };
}

export function createDemoInquiry(raw: unknown) {
  const data = contactInquiryInputSchema.parse(raw);
  return {
    id: "demo-inquiry",
    name: data.name,
    locationName: getLocationById(data.locationId).name,
    inquiryType: data.inquiryType,
    createdAt: new Date().toISOString(),
  };
}