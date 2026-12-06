import { createServerFn } from "@tanstack/react-start";
import {
  MODIFIER_CATALOG,
  getLocationById,
  getMenuItemById,
} from "@/data/jimbos";
import {
  computeOrderTotals,
  computeUnitPriceCents,
  contactInquiryInputSchema,
  directOrderInputSchema,
} from "@/lib/order-pricing";

export interface OrderConfirmation {
  id: string;
  orderNumber: string;
  locationId: string;
  locationName: string;
  locationAddress: string;
  locationPhone: string;
  fulfillmentType: "pickup" | "delivery";
  customerName: string;
  estimatedMinutes: number;
  subtotalCents: number;
  taxCents: number;
  deliveryFeeCents: number;
  totalCents: number;
  itemCount: number;
  createdAt: string;
}

export interface InquiryConfirmation {
  id: string;
  name: string;
  locationName: string;
  inquiryType: "General" | "Catering" | "Feedback";
  createdAt: string;
}

function generateOrderNumber(): string {
  const rand = Math.floor(10000 + Math.random() * 89999);
  return `JHP-${rand}`;
}

export const submitDirectOrder = createServerFn({ method: "POST" })
  .inputValidator((raw: unknown) => directOrderInputSchema.parse(raw))
  .handler(async ({ data }): Promise<OrderConfirmation> => {
    const location = getLocationById(data.locationId);

    const canonicalItems = data.items.map((line) => {
      const menuItem = getMenuItemById(line.itemId);
      if (!menuItem) {
        throw new Error(`Menu item not found: ${line.itemId}`);
      }
      const validModifierIds = line.modifierIds.filter((id) =>
        menuItem.allowedModifiers.includes(id),
      );
      const unitPriceCents = computeUnitPriceCents(menuItem.priceCents, validModifierIds);
      return {
        itemId: menuItem.id,
        name: menuItem.name,
        quantity: line.quantity,
        basePriceCents: menuItem.priceCents,
        modifierIds: validModifierIds,
        modifiers: validModifierIds.map((id) => ({
          id,
          label: MODIFIER_CATALOG[id]?.label ?? id,
          priceCents: MODIFIER_CATALOG[id]?.priceCents ?? 0,
        })),
        unitPriceCents,
        lineTotalCents: unitPriceCents * line.quantity,
        notes: line.notes ?? "",
      };
    });

    const totals = computeOrderTotals(
      canonicalItems.map((c) => ({
        basePriceCents: c.basePriceCents,
        modifierIds: c.modifierIds,
        quantity: c.quantity,
      })),
      data.fulfillmentType,
    );

    const estimatedMinutes =
      data.fulfillmentType === "delivery" ? location.deliveryMinutes : location.pickupMinutes;
    const orderNumber = generateOrderNumber();

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: inserted, error } = await supabaseAdmin
      .from("orders")
      .insert({
        order_number: orderNumber,
        location_id: location.id,
        location_name: location.name,
        fulfillment_type: data.fulfillmentType,
        customer_name: data.customerName,
        customer_phone: data.customerPhone,
        customer_email: data.customerEmail ? data.customerEmail : null,
        delivery_address:
          data.fulfillmentType === "delivery" && data.deliveryAddress
            ? data.deliveryAddress
            : null,
        delivery_apt:
          data.fulfillmentType === "delivery" && data.deliveryApt ? data.deliveryApt : null,
        delivery_notes: data.deliveryNotes ? data.deliveryNotes : null,
        items: canonicalItems,
        subtotal_cents: totals.subtotalCents,
        tax_cents: totals.taxCents,
        delivery_fee_cents: totals.deliveryFeeCents,
        total_cents: totals.totalCents,
        estimated_minutes: estimatedMinutes,
      })
      .select("id, order_number, created_at")
      .single();

    if (error || !inserted) {
      console.error("[Orders] Failed to save order:", error);
      throw new Error("We couldn't submit your order right now. Please try again.");
    }

    return {
      id: inserted.id,
      orderNumber: inserted.order_number,
      locationId: location.id,
      locationName: location.name,
      locationAddress: `${location.address}, ${location.cityStateZip}`,
      locationPhone: location.phoneDisplay,
      fulfillmentType: data.fulfillmentType,
      customerName: data.customerName,
      estimatedMinutes,
      subtotalCents: totals.subtotalCents,
      taxCents: totals.taxCents,
      deliveryFeeCents: totals.deliveryFeeCents,
      totalCents: totals.totalCents,
      itemCount: canonicalItems.reduce((sum, i) => sum + i.quantity, 0),
      createdAt: inserted.created_at,
    };
  });

export const submitContactInquiry = createServerFn({ method: "POST" })
  .inputValidator((raw: unknown) => contactInquiryInputSchema.parse(raw))
  .handler(async ({ data }): Promise<InquiryConfirmation> => {
    const location = getLocationById(data.locationId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: inserted, error } = await supabaseAdmin
      .from("contact_inquiries")
      .insert({
        name: data.name,
        email: data.email,
        phone: data.phone ? data.phone : null,
        location_id: location.id,
        location_name: location.name,
        inquiry_type: data.inquiryType,
        message: data.message,
      })
      .select("id, created_at")
      .single();

    if (error || !inserted) {
      console.error("[Contact] Failed to save inquiry:", error);
      throw new Error("We couldn't send your message right now. Please try again.");
    }

    return {
      id: inserted.id,
      name: data.name,
      locationName: location.name,
      inquiryType: data.inquiryType,
      createdAt: inserted.created_at,
    };
  });