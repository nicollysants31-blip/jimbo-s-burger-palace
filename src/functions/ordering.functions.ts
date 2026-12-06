import { createServerFn } from "@tanstack/react-start";
import { createDemoInquiry, createDemoOrder } from "@/lib/demo-confirmations";
import { contactInquiryInputSchema, directOrderInputSchema } from "@/lib/order-pricing";

export type OrderConfirmation = ReturnType<typeof createDemoOrder>;
export type InquiryConfirmation = ReturnType<typeof createDemoInquiry>;

// Keep existing endpoints safe for any callers: concept previews never write records.
export const submitDirectOrder = createServerFn({ method: "POST" })
  .inputValidator((raw: unknown) => directOrderInputSchema.parse(raw))
  .handler(({ data }): OrderConfirmation => createDemoOrder(data));

export const submitContactInquiry = createServerFn({ method: "POST" })
  .inputValidator((raw: unknown) => contactInquiryInputSchema.parse(raw))
  .handler(({ data }): InquiryConfirmation => createDemoInquiry(data));
