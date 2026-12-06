import { useEffect, useState } from "react";
import { Minus, Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MODIFIER_CATALOG, formatCents, type MenuItem } from "@/data/jimbos";
import { computeUnitPriceCents } from "@/lib/order-pricing";

interface ItemCustomizeModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onConfirm: (item: MenuItem, modifierIds: string[], quantity: number, notes: string) => void;
}

export function ItemCustomizeModal({ item, onClose, onConfirm }: ItemCustomizeModalProps) {
  const [selectedMods, setSelectedMods] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (item) {
      setSelectedMods([]);
      setQuantity(1);
      setNotes("");
    }
  }, [item]);

  if (!item) return null;

  const toggleMod = (modId: string) => {
    setSelectedMods((prev) =>
      prev.includes(modId) ? prev.filter((id) => id !== modId) : [...prev, modId],
    );
  };

  const unitPrice = computeUnitPriceCents(item.priceCents, selectedMods);
  const totalPrice = unitPrice * quantity;

  return (
    <Dialog open={Boolean(item)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl uppercase">{item.name}</DialogTitle>
          <DialogDescription className="text-sm leading-relaxed">
            {item.description}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5 py-2">
          {item.allowedModifiers.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-sm font-bold tracking-wide text-foreground uppercase">
                Make It Your Way
              </h4>
              <div className="space-y-2">
                {item.allowedModifiers.map((modId) => {
                  const mod = MODIFIER_CATALOG[modId];
                  if (!mod) return null;
                  const checked = selectedMods.includes(modId);
                  return (
                    <label
                      key={modId}
                      className="flex cursor-pointer items-center justify-between rounded-lg border border-border bg-background px-3.5 py-2.5 transition-colors hover:border-primary/50"
                    >
                      <span className="flex items-center gap-3">
                        <Checkbox
                          checked={checked}
                          onCheckedChange={() => toggleMod(modId)}
                          aria-label={mod.label}
                        />
                        <span className="text-sm font-medium text-foreground">{mod.label}</span>
                      </span>
                      <span className="text-sm font-semibold text-muted-foreground">
                        +{formatCents(mod.priceCents)}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="item-notes" className="text-sm font-semibold">
              Kitchen Instructions (optional)
            </Label>
            <Textarea
              id="item-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="No onions, sauce on the side, extra crispy..."
              maxLength={200}
              rows={2}
            />
          </div>
        </div>

        <DialogFooter className="flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-8 text-center text-base font-bold">{quantity}</span>
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => setQuantity((q) => Math.min(25, q + 1))}
              aria-label="Increase quantity"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          <Button
            type="button"
            size="lg"
            className="w-full sm:w-auto"
            onClick={() => {
              onConfirm(item, selectedMods, quantity, notes);
              onClose();
            }}
          >
            Add to Order &bull; {formatCents(totalPrice)}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}