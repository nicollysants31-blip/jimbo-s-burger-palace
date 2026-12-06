import { z } from "zod";
import { LOCATIONS, MODIFIER_CATALOG, getMenuItemById } from "@/data/jimbos";

export const NYC_TAX_RATE = 0.08875;
export const DIRECT_DELIVERY_FEE_CENTS = 299;

export interface CartLineItem {
  lineId: string;
  itemId: string;
  name: string;
  basePriceCents: number;
  modifierIds: string[];
  quantity: number;
  notes: string;
}

export function computeUnitPriceCents(basePriceCents: number, modifierIds: string[]): number {
  const modTotal = modifierIds.reduce((sum, id) => sum + (MODIFIER_CATALOG[id]?.priceCents ?? 0), 0);
  return basePriceCents + modTotal;
}

export function computeOrderTotals(
  items: Array<{ basePriceCents: number; modifierIds: string[]; quantity: number }>,
  fulfillmentType: "pickup" | "delivery",
) {
  const subtotalCents = items.reduce((sum, line) => {
    const unit = computeUnitPriceCents(line.basePriceCents, line.modifierIds);
    return sum + unit * line.quantity;
  }, 0);
  const taxCents = Math.round(subtotalCents * NYC_TAX_RATE);
  const deliveryFeeCents = fulfillmentType === "delivery" && subtotalCents > 0 ? DIRECT_DELIVERY_FEE_CENTS : 0;
  const totalCents = subtotalCents + taxCents + deliveryFeeCents;
  const estimatedAppSavingsCents = Math.round(subtotalCents * 0.22) + (fulfillmentType === "pickup" ? 299 : 399);
  return { subtotalCents, taxCents, deliveryFeeCents, totalCents, estimatedAppSavingsCents };
}

const VALID_LOCATION_IDS = LOCATIONS.map((l) => l.id) as [string, ...string[]];

export const directOrderInputSchema = z
  .object({
    locationId: z.enum(VALID_LOCATION_IDS),
    fulfillmentType: z.enum(["pickup", "delivery"]),
    customerName: z.string().trim().min(2, "Please enter your name").max(100),
    customerPhone: z
      .string()
      .trim()
      .min(7, "Please enter a valid phone number")
      .max(25)
      .regex(/^[0-9+().\-\s]+$/, "Phone number contains invalid characters"),
    customerEmail: z
      .string()
      .trim()
      .email("Enter a valid email address")
      .max(255)
      .optional()
      .or(z.literal("")),
    deliveryAddress: z.string().trim().max(200).optional().or(z.literal("")),
    deliveryApt: z.string().trim().max(50).optional().or(z.literal("")),
    deliveryNotes: z.string().trim().max(300).optional().or(z.literal("")),
    items: z
      .array(
        z.object({
          itemId: z.string().trim().min(1),
          modifierIds: z.array(z.string()).max(10),
          quantity: z.number().int().min(1).max(25),
          notes: z.string().trim().max(200).optional().default(""),
        }),
      )
      .min(1, "Your cart is empty")
      .max(30),
  })
  .superRefine((val, ctx) => {
    if (val.fulfillmentType === "delivery" && (!val.deliveryAddress || val.deliveryAddress.trim().length < 5)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["deliveryAddress"],
        message: "Please enter your NYC street address for delivery",
      });
    }
    for (const item of val.items) {
      const menuItem = getMenuItemById(item.itemId);
      if (!menuItem) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["items"],
          message: `Unknown menu item: ${item.itemId}`,
        });
      }
    }
  });

export type DirectOrderInput = z.infer<typeof directOrderInputSchema>;

export const contactInquiryInputSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100),
  email: z.string().trim().email("Please enter a valid email address").max(255),
  phone: z
    .string()
    .trim()
    .max(25)
    .regex(/^[0-9+().\-\s]*$/, "Phone number contains invalid characters")
    .optional()
    .or(z.literal("")),
  locationId: z.enum(VALID_LOCATION_IDS),
  inquiryType: z.enum(["General", "Catering", "Feedback"]),
  message: z.string().trim().min(10, "Please share at least 10 characters about your request").max(1500),
});

export type ContactInquiryInput = z.infer<typeof contactInquiryInputSchema>;