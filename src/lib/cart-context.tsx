import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { LOCATIONS, type BranchLocation, type MenuItem } from "@/data/jimbos";
import type { CartLineItem } from "@/lib/order-pricing";

const STORAGE_KEY = "jimbos-direct-cart-v1";

interface StoredCartState {
  items: CartLineItem[];
  locationId: BranchLocation["id"];
  fulfillmentType: "pickup" | "delivery";
}

interface CartContextValue {
  items: CartLineItem[];
  itemCount: number;
  locationId: BranchLocation["id"];
  fulfillmentType: "pickup" | "delivery";
  isDrawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  setLocationId: (id: BranchLocation["id"]) => void;
  setFulfillmentType: (mode: "pickup" | "delivery") => void;
  addItem: (item: MenuItem, modifierIds?: string[], quantity?: number, notes?: string) => void;
  updateQuantity: (lineId: string, delta: number) => void;
  removeItem: (lineId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function makeLineKey(itemId: string, modifierIds: string[], notes: string): string {
  const sortedMods = [...modifierIds].sort().join(",");
  return `${itemId}__${sortedMods}__${notes.trim().toLowerCase()}`;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLineItem[]>([]);
  const [locationId, setLocationIdState] = useState<BranchLocation["id"]>("willis-bronx");
  const [fulfillmentType, setFulfillmentTypeState] = useState<"pickup" | "delivery">("pickup");
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StoredCartState>;
        if (Array.isArray(parsed.items)) setItems(parsed.items);
        if (parsed.locationId && LOCATIONS.some((l) => l.id === parsed.locationId)) {
          setLocationIdState(parsed.locationId);
        }
        if (parsed.fulfillmentType === "pickup" || parsed.fulfillmentType === "delivery") {
          setFulfillmentTypeState(parsed.fulfillmentType);
        }
      }
    } catch {
      // Ignore malformed local storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const payload: StoredCartState = { items, locationId, fulfillmentType };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [items, locationId, fulfillmentType, hydrated]);

  const addItem = useCallback(
    (item: MenuItem, modifierIds: string[] = [], quantity = 1, notes = "") => {
      const lineId = makeLineKey(item.id, modifierIds, notes);
      setItems((prev) => {
        const existing = prev.find((l) => l.lineId === lineId);
        if (existing) {
          return prev.map((l) =>
            l.lineId === lineId ? { ...l, quantity: Math.min(25, l.quantity + quantity) } : l,
          );
        }
        return [
          ...prev,
          {
            lineId,
            itemId: item.id,
            name: item.name,
            basePriceCents: item.priceCents,
            modifierIds: [...modifierIds],
            quantity,
            notes: notes.trim(),
          },
        ];
      });
      toast.success(`Added ${item.name} to your order`, {
        action: {
          label: "View Order",
          onClick: () => setDrawerOpen(true),
        },
      });
    },
    [],
  );

  const updateQuantity = useCallback((lineId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((line) =>
          line.lineId === lineId ? { ...line, quantity: line.quantity + delta } : line,
        )
        .filter((line) => line.quantity > 0),
    );
  }, []);

  const removeItem = useCallback((lineId: string) => {
    setItems((prev) => prev.filter((line) => line.lineId !== lineId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const itemCount = useMemo(() => items.reduce((sum, line) => sum + line.quantity, 0), [items]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      itemCount,
      locationId,
      fulfillmentType,
      isDrawerOpen,
      setDrawerOpen,
      setLocationId: setLocationIdState,
      setFulfillmentType: setFulfillmentTypeState,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [items, itemCount, locationId, fulfillmentType, isDrawerOpen, addItem, updateQuantity, removeItem, clearCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}