import { useState } from "react";
import { Plus, SlidersHorizontal } from "lucide-react";
import heroBurgerImg from "@/assets/hero-burger.jpg";
import breakfastPlatterImg from "@/assets/breakfast-platter.jpg";
import chickenSandwichImg from "@/assets/chicken-sandwich.jpg";
import shakesFriesImg from "@/assets/shakes-fries.jpg";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  formatCents,
  type MenuCategoryId,
  type MenuItem,
} from "@/data/jimbos";
import { Button } from "@/components/ui/button";
import { ItemCustomizeModal } from "@/components/ItemCustomizeModal";
import { useCart } from "@/lib/cart-context";

const CATEGORY_PHOTOS: Record<MenuCategoryId, { src: string; alt: string }> = {
  burgers: { src: heroBurgerImg, alt: "Double smashed cheeseburger and crinkle fries" },
  breakfast: { src: breakfastPlatterImg, alt: "Blueberry buttermilk pancakes, eggs, sausage, and grits" },
  chicken: { src: chickenSandwichImg, alt: "Crispy buttermilk fried chicken sandwich with onion rings" },
  sides: { src: shakesFriesImg, alt: "Golden crinkle fries with melted cheddar cheese" },
  shakes: { src: shakesFriesImg, alt: "Hand-spun chocolate and strawberry diner milkshakes" },
};

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>("burgers");
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const { addItem } = useCart();

  const activeMeta = MENU_CATEGORIES.find((c) => c.id === activeCategory) ?? MENU_CATEGORIES[0]!;
  const filteredItems = MENU_ITEMS.filter((item) => item.category === activeCategory);
  const categoryPhoto = CATEGORY_PHOTOS[activeCategory];

  return (
    <section id="menu" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <h2 className="font-display text-4xl font-bold uppercase sm:text-5xl">
              Order Direct From The Grill
            </h2>
            <p className="max-w-2xl text-base text-muted-foreground">
              Real neighborhood pricing with zero third-party markups. Customize any burger,
              platter, or sandwich and check out in seconds.
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Menu categories"
          className="mt-8 flex gap-2 overflow-x-auto pb-2"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = category.id === activeCategory;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={
                  isActive
                    ? "shrink-0 cursor-pointer rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-sm transition-colors"
                    : "shrink-0 cursor-pointer rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground/80 transition-colors hover:border-primary/40 hover:text-foreground"
                }
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm lg:sticky lg:top-24">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={categoryPhoto.src}
                  alt={categoryPhoto.alt}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="font-display text-2xl font-bold uppercase">{activeMeta.label}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {activeMeta.tagline}
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="diner-card flex flex-col justify-between p-5 transition-shadow hover:shadow-md"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-bold leading-snug uppercase text-foreground">
                      {item.name}
                    </h3>
                    <span className="shrink-0 font-display text-lg font-bold text-primary">
                      {formatCents(item.priceCents)}
                    </span>
                  </div>
                  {item.badge && (
                    <span className="inline-block rounded-full bg-diner-amber/20 px-2.5 py-0.5 text-xs font-bold text-diner-amber-foreground">
                      {item.badge}
                    </span>
                  )}
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2 pt-3 border-t border-border/70">
                  <Button
                    type="button"
                    size="sm"
                    className="flex-1 gap-1.5 font-semibold"
                    onClick={() => addItem(item)}
                  >
                    <Plus className="h-4 w-4" /> Add to Order
                  </Button>
                  {item.customizable && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="gap-1.5"
                      onClick={() => setCustomizingItem(item)}
                    >
                      <SlidersHorizontal className="h-3.5 w-3.5" /> Customize
                    </Button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <ItemCustomizeModal
        item={customizingItem}
        onClose={() => setCustomizingItem(null)}
        onConfirm={(item, mods, qty, notes) => addItem(item, mods, qty, notes)}
      />
    </section>
  );
}