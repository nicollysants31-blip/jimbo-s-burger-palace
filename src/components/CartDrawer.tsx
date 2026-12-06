import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowLeft,
  CheckCircle2,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { LOCATIONS, MODIFIER_CATALOG, formatCents, getLocationById } from "@/data/jimbos";
import { useCart } from "@/lib/cart-context";
import {
  computeOrderTotals,
  computeUnitPriceCents,
  directOrderInputSchema,
} from "@/lib/order-pricing";
import { submitDirectOrder, type OrderConfirmation } from "@/functions/ordering.functions";

type DrawerStep = "cart" | "checkout" | "confirmed";

export function CartDrawer() {
  const {
    items,
    itemCount,
    locationId,
    fulfillmentType,
    isDrawerOpen,
    setDrawerOpen,
    setLocationId,
    setFulfillmentType,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [step, setStep] = useState<DrawerStep>("cart");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [deliveryApt, setDeliveryApt] = useState("");
  const [deliveryNotes, setDeliveryNotes] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);

  const runSubmitOrder = useServerFn(submitDirectOrder);
  const activeLocation = getLocationById(locationId);
  const totals = computeOrderTotals(items, fulfillmentType);

  const handleOpenChange = (open: boolean) => {
    setDrawerOpen(open);
    if (!open && step === "confirmed") {
      setStep("cart");
      setConfirmation(null);
    }
  };

  const handleCheckoutSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const payload = {
      locationId,
      fulfillmentType,
      customerName,
      customerPhone,
      customerEmail,
      deliveryAddress: fulfillmentType === "delivery" ? deliveryAddress : "",
      deliveryApt: fulfillmentType === "delivery" ? deliveryApt : "",
      deliveryNotes,
      items: items.map((line) => ({
        itemId: line.itemId,
        modifierIds: line.modifierIds,
        quantity: line.quantity,
        notes: line.notes,
      })),
    };

    const parsed = directOrderInputSchema.safeParse(payload);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      setFormError(firstIssue?.message ?? "Please check your order details.");
      return;
    }

    setSubmitting(true);
    try {
      const receipt = await runSubmitOrder({ data: parsed.data });
      setConfirmation(receipt);
      clearCart();
      setStep("confirmed");
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Could not place order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Sheet open={isDrawerOpen} onOpenChange={handleOpenChange}>
      <SheetContent side="right" className="flex w-full flex-col p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border px-6 py-4 text-left">
          <SheetTitle className="flex items-center gap-2 font-display text-2xl uppercase">
            {step === "checkout" && (
              <button
                type="button"
                onClick={() => {
                  setFormError(null);
                  setStep("cart");
                }}
                className="cursor-pointer rounded-md p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"
                aria-label="Back to cart"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
            )}
            {step === "cart" && `Your Direct Order (${itemCount})`}
            {step === "checkout" && "Direct Checkout"}
            {step === "confirmed" && "Order Confirmed"}
          </SheetTitle>
          <SheetDescription>
            {step === "confirmed"
              ? "Fired straight to the Jimbo's grill — no middleman fees."
              : `${activeLocation.shortName} • Est. ${fulfillmentType === "pickup" ? activeLocation.pickupMinutes : activeLocation.deliveryMinutes} min`}
          </SheetDescription>
        </SheetHeader>

        {step === "confirmed" && confirmation ? (
          <div className="flex flex-1 flex-col justify-between overflow-y-auto px-6 py-6">
            <div className="space-y-5">
              <div className="rounded-xl border border-success/30 bg-success/10 p-5 text-center">
                <CheckCircle2 className="mx-auto h-11 w-11 text-success" />
                <p className="mt-2 text-xs font-bold tracking-wider text-success uppercase">
                  Order #{confirmation.orderNumber}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold uppercase text-foreground">
                  Thanks, {confirmation.customerName}!
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Your {confirmation.fulfillmentType} order is in the kitchen. Estimated ready time:{" "}
                  <strong className="text-foreground">{confirmation.estimatedMinutes} minutes</strong>.
                </p>
              </div>

              <div className="space-y-2.5 rounded-xl border border-border bg-card p-4 text-sm">
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <div className="font-semibold text-foreground">{confirmation.locationName}</div>
                    <div className="text-muted-foreground">{confirmation.locationAddress}</div>
                    <div className="text-muted-foreground">{confirmation.locationPhone}</div>
                  </div>
                </div>
                <div className="border-t border-border pt-2.5 space-y-1">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal ({confirmation.itemCount} items)</span>
                    <span>{formatCents(confirmation.subtotalCents)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>NYC Sales Tax</span>
                    <span>{formatCents(confirmation.taxCents)}</span>
                  </div>
                  {confirmation.deliveryFeeCents > 0 && (
                    <div className="flex justify-between text-muted-foreground">
                      <span>Direct Delivery</span>
                      <span>{formatCents(confirmation.deliveryFeeCents)}</span>
                    </div>
                  )}
                  <div className="flex justify-between pt-1 text-base font-bold text-foreground">
                    <span>Total Due</span>
                    <span>{formatCents(confirmation.totalCents)}</span>
                  </div>
                </div>
              </div>
            </div>

            <Button
              type="button"
              size="lg"
              className="mt-6 w-full"
              onClick={() => {
                setStep("cart");
                setConfirmation(null);
                setDrawerOpen(false);
              }}
            >
              Done &amp; Back to Menu
            </Button>
          </div>
        ) : step === "checkout" ? (
          <form onSubmit={handleCheckoutSubmit} className="flex flex-1 flex-col overflow-hidden">
            <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
              <div className="space-y-2">
                <Label htmlFor="checkout-location" className="text-xs font-bold uppercase tracking-wide">
                  NYC Branch
                </Label>
                <select
                  id="checkout-location"
                  value={locationId}
                  onChange={(e) => setLocationId(e.target.value as typeof locationId)}
                  className="h-10 w-full rounded-md border border-input bg-card px-3 text-sm font-medium text-foreground"
                >
                  {LOCATIONS.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.shortName} ({loc.address})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <Button
                  type="button"
                  variant={fulfillmentType === "pickup" ? "default" : "outline"}
                  onClick={() => setFulfillmentType("pickup")}
                >
                  Pickup (Free)
                </Button>
                <Button
                  type="button"
                  variant={fulfillmentType === "delivery" ? "default" : "outline"}
                  onClick={() => setFulfillmentType("delivery")}
                >
                  Delivery ($2.99)
                </Button>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="checkout-name">Full Name *</Label>
                <Input
                  id="checkout-name"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Marcus Rivera"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="checkout-phone">Mobile Phone *</Label>
                <Input
                  id="checkout-phone"
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="(718) 555-0199"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="checkout-email">Email (optional)</Label>
                <Input
                  id="checkout-email"
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </div>

              {fulfillmentType === "delivery" && (
                <div className="space-y-3 rounded-lg border border-border bg-secondary/40 p-3.5">
                  <div className="space-y-1.5">
                    <Label htmlFor="checkout-address">Delivery Street Address (NYC) *</Label>
                    <Input
                      id="checkout-address"
                      required
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="410 E 143rd St, Bronx, NY 10454"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="checkout-apt">Apt / Floor / Buzzer</Label>
                    <Input
                      id="checkout-apt"
                      value={deliveryApt}
                      onChange={(e) => setDeliveryApt(e.target.value)}
                      placeholder="Apt 4B, Ring #14"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <Label htmlFor="checkout-notes">Order Notes</Label>
                <Textarea
                  id="checkout-notes"
                  value={deliveryNotes}
                  onChange={(e) => setDeliveryNotes(e.target.value)}
                  placeholder="Extra napkins, ketchup packets, or drop-off note"
                  rows={2}
                />
              </div>

              {formError && (
                <p role="alert" className="rounded-md bg-destructive/10 px-3 py-2 text-sm font-medium text-destructive">
                  {formError}
                </p>
              )}
            </div>

            <div className="border-t border-border bg-card px-6 py-4 space-y-3">
              <div className="flex items-center justify-between text-base font-bold">
                <span>Total</span>
                <span>{formatCents(totals.totalCents)}</span>
              </div>
              <Button type="submit" size="lg" className="w-full" disabled={submitting}>
                {submitting ? "Sending to Grill..." : `Place Direct Order • ${formatCents(totals.totalCents)}`}
              </Button>
            </div>
          </form>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <div className="grid h-14 w-14 place-items-center rounded-full bg-secondary text-muted-foreground">
              <ShoppingBag className="h-7 w-7" />
            </div>
            <div className="space-y-1">
              <h3 className="font-display text-xl font-bold uppercase">Your bag is empty</h3>
              <p className="text-sm text-muted-foreground">
                Add a smashed burger, breakfast platter, or hand-spun shake to order direct.
              </p>
            </div>
            <Button type="button" onClick={() => setDrawerOpen(false)}>
              Browse the Menu
            </Button>
          </div>
        ) : (
          <div className="flex flex-1 flex-col overflow-hidden">
            <div className="border-b border-border bg-secondary/45 px-6 py-3 space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-foreground">Location:</span>
                <select
                  aria-label="Select branch location"
                  value={locationId}
                  onChange={(e) => setLocationId(e.target.value as typeof locationId)}
                  className="rounded border border-input bg-card px-2.5 py-1 text-xs font-semibold text-foreground"
                >
                  {LOCATIONS.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.shortName}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setFulfillmentType("pickup")}
                  className={
                    fulfillmentType === "pickup"
                      ? "cursor-pointer rounded-md bg-primary py-1.5 text-xs font-bold text-primary-foreground"
                      : "cursor-pointer rounded-md border border-border bg-card py-1.5 text-xs font-semibold text-foreground"
                  }
                >
                  Pickup • {activeLocation.pickupMinutes}m
                </button>
                <button
                  type="button"
                  onClick={() => setFulfillmentType("delivery")}
                  className={
                    fulfillmentType === "delivery"
                      ? "cursor-pointer rounded-md bg-primary py-1.5 text-xs font-bold text-primary-foreground"
                      : "cursor-pointer rounded-md border border-border bg-card py-1.5 text-xs font-semibold text-foreground"
                  }
                >
                  Delivery • {activeLocation.deliveryMinutes}m
                </button>
              </div>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto px-6 py-4">
              {items.map((line) => {
                const unitCents = computeUnitPriceCents(line.basePriceCents, line.modifierIds);
                return (
                  <div key={line.lineId} className="rounded-xl border border-border bg-card p-3.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="font-semibold text-foreground">{line.name}</div>
                        {line.modifierIds.length > 0 && (
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            {line.modifierIds.map((id) => MODIFIER_CATALOG[id]?.label ?? id).join(", ")}
                          </p>
                        )}
                        {line.notes && (
                          <p className="mt-0.5 text-xs italic text-muted-foreground">
                            Note: {line.notes}
                          </p>
                        )}
                      </div>
                      <span className="shrink-0 font-bold text-foreground">
                        {formatCents(unitCents * line.quantity)}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          className="h-7 w-7"
                          onClick={() => updateQuantity(line.lineId, -1)}
                          aria-label={`Decrease quantity of ${line.name}`}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </Button>
                        <span className="w-6 text-center text-sm font-bold">{line.quantity}</span>
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          className="h-7 w-7"
                          onClick={() => updateQuantity(line.lineId, 1)}
                          aria-label={`Increase quantity of ${line.name}`}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(line.lineId)}
                        className="cursor-pointer text-xs text-muted-foreground hover:text-destructive inline-flex items-center gap-1"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-border bg-card px-6 py-4 space-y-2 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>{formatCents(totals.subtotalCents)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>NYC Sales Tax</span>
                <span>{formatCents(totals.taxCents)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>{fulfillmentType === "pickup" ? "Direct Pickup" : "Direct Delivery"}</span>
                <span>{totals.deliveryFeeCents === 0 ? "Free" : formatCents(totals.deliveryFeeCents)}</span>
              </div>
              <div className="flex justify-between border-t border-border pt-2 text-base font-bold text-foreground">
                <span>Estimated Total</span>
                <span>{formatCents(totals.totalCents)}</span>
              </div>
              <p className="text-xs font-medium text-success">
                You save ~{formatCents(totals.estimatedAppSavingsCents)} vs. third-party delivery apps.
              </p>
              <Button
                type="button"
                size="lg"
                className="mt-2 w-full"
                onClick={() => setStep("checkout")}
              >
                Proceed to Direct Checkout
              </Button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}