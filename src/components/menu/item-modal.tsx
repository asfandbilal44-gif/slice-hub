"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import type { MenuItem } from "@/lib/types";
import { pizzaSizes, itemPrice } from "@/lib/types";
import { extrasFor, ratingFor, isNew } from "@/lib/food-flags";
import { useCart } from "@/store/cart";
import { useFavorites } from "@/store/favorites";
import { useRecent } from "@/store/recent";
import { useItemModal } from "@/store/modal";
import { formatRs } from "@/lib/site";
import {
  Star,
  Minus,
  Plus,
  Check,
  Heart,
  Flame,
  Sparkles,
  X,
  ShoppingBag,
} from "lucide-react";

export function ItemModal() {
  const item = useItemModal((s) => s.item);
  const close = useItemModal((s) => s.close);

  // Track recently viewed — push the slug whenever a new item opens.
  useEffect(() => {
    if (item) useRecent.getState().push(item.slug);
  }, [item]);

  return (
    <Dialog open={!!item} onOpenChange={(v) => !v && close()}>
      <DialogContent
        showCloseButton={false}
        className="max-w-[calc(100%-1.5rem)] sm:max-w-3xl p-0 gap-0 overflow-hidden rounded-3xl border-border"
      >
        {item && <ModalBody key={item.id} item={item} />}
      </DialogContent>
    </Dialog>
  );
}

function ModalBody({ item }: { item: MenuItem }) {
  const close = useItemModal((s) => s.close);
  const add = useCart((s) => s.add);
  const favIds = useFavorites((s) => s.ids);
  const isFav = favIds.includes(item.slug);
  const sizes = item.hasSizes ? pizzaSizes(item) : [];
  const extras = extrasFor(item.category.slug);

  const [sizeIdx, setSizeIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [picked, setPicked] = useState<string[]>([]);
  const [added, setAdded] = useState(false);

  const { rating, reviews } = ratingFor(item.slug);
  const basePrice = item.hasSizes ? sizes[sizeIdx].price : itemPrice(item);
  const extrasTotal = extras
    .filter((e) => picked.includes(e.id))
    .reduce((n, e) => n + e.price, 0);
  const unitPrice = basePrice + extrasTotal;
  const lineTotal = unitPrice * qty;

  const toggleExtra = (id: string) =>
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const handleAdd = () => {
    const sz = item.hasSizes ? sizes[sizeIdx] : null;
    const selExtras = extras.filter((e) => picked.includes(e.id));
    add({
      key: `item-${item.slug}-${sz?.short ?? "std"}${
        selExtras.length ? "-" + selExtras.map((e) => e.id).sort().join("+") : ""
      }`,
      kind: "item",
      slug: item.slug,
      name: item.name,
      size: sz?.label ?? null,
      extras: selExtras.length ? selExtras.map((e) => e.label) : undefined,
      price: unitPrice,
      qty,
      image: item.image,
    });
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      close();
    }, 700);
  };

  const stars = Array.from({ length: 5 }, (_, i) => i + 1);

  return (
    <div className="grid md:grid-cols-2 max-h-[85vh] md:max-h-[80vh]">
      {/* Image side */}
      <div className="relative h-48 sm:h-56 md:h-auto md:min-h-[420px]">
        <img
          src={item.image}
          alt={item.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-black/10" />

        {item.badge === "SPICY" && (
          <span className="absolute top-3 left-3 flex items-center gap-1 bg-tomato text-white text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full">
            <Flame className="h-3 w-3" /> Spicy
          </span>
        )}
        {item.badge === "BEST SELLER" && (
          <span className="absolute top-3 left-3 flex items-center gap-1 bg-yellow text-ink text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full">
            <Star className="h-3 w-3 fill-ink" /> Best Seller
          </span>
        )}
        {item.badge !== "BEST SELLER" && item.badge !== "SPICY" && isNew(item.slug) && (
          <span className="absolute top-3 left-3 flex items-center gap-1 bg-yellow text-ink text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full">
            <Sparkles className="h-3 w-3" /> New
          </span>
        )}

        {/* Custom close button (white, visible on image) */}
        <button
          onClick={close}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 hover:bg-white shadow-card flex items-center justify-center transition"
          aria-label="Close item details"
        >
          <X className="h-4 w-4 text-ink" />
        </button>
      </div>

      {/* Content side */}
      <div className="flex flex-col overflow-y-auto scrollbar-thin">
        <div className="p-4 sm:p-5 pb-2">
          <p className="text-[10px] font-bold uppercase tracking-widest text-tomato/80">
            {item.category.name}
          </p>
          <DialogTitle asChild>
            <h2 className="text-xl sm:text-2xl font-extrabold leading-tight mt-0.5">
              {item.name}
            </h2>
          </DialogTitle>
          <DialogDescription className="sr-only">
            Customize {item.name} — choose size, extras and quantity, then add
            it to your order bag.
          </DialogDescription>

          {/* Rating row */}
          <div className="flex items-center gap-2 mt-1.5">
            <span className="flex items-center gap-0.5">
              {stars.map((s) => (
                <Star
                  key={s}
                  className={`h-3.5 w-3.5 ${
                    s <= Math.round(rating)
                      ? "fill-yellow text-yellow-dark"
                      : "text-border"
                  }`}
                />
              ))}
            </span>
            <span className="text-sm font-bold">{rating.toFixed(1)}</span>
            <span className="text-xs text-muted-foreground">
              ({reviews}+ reviews)
            </span>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed mt-2">
            {item.description}
          </p>
        </div>

        {/* Sizes */}
        {item.hasSizes && sizes.length > 0 && (
          <div className="px-4 sm:px-5 mt-2">
            <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-2">
              Choose size
            </p>
            <div className="flex gap-2">
              {sizes.map((sz, idx) => (
                <button
                  key={sz.short}
                  onClick={() => setSizeIdx(idx)}
                  className={`flex-1 rounded-2xl px-2 py-2.5 text-center transition border-2 ${
                    idx === sizeIdx
                      ? "bg-yellow/15 border-yellow"
                      : "bg-cream border-border hover:border-ink/25"
                  }`}
                >
                  <span className="block text-sm font-bold">{sz.short}</span>
                  <span className="block text-[11px] text-muted-foreground">
                    {sz.label.match(/\d+/)?.[0]
                      ? `${sz.label.match(/\d+/)?.[0]}" pizza`
                      : ""}
                  </span>
                  <span className="block text-xs font-extrabold mt-0.5">
                    {formatRs(sz.price)}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Extras */}
        {extras.length > 0 && (
          <div className="px-4 sm:px-5 mt-4">
            <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-2">
              Add extras
            </p>
            <div className="space-y-1.5">
              {extras.map((e) => {
                const on = picked.includes(e.id);
                return (
                  <button
                    key={e.id}
                    onClick={() => toggleExtra(e.id)}
                    className={`w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-left transition border ${
                      on
                        ? "bg-yellow/10 border-yellow"
                        : "bg-cream border-border hover:border-ink/25"
                    }`}
                    aria-pressed={on}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className={`w-4.5 h-4.5 rounded-md border flex items-center justify-center transition ${
                          on ? "bg-yellow border-yellow" : "bg-white border-border"
                        }`}
                      >
                        {on && <Check className="h-3 w-3 text-ink" />}
                      </span>
                      <span className="text-sm font-medium">{e.label}</span>
                    </span>
                    <span className="text-xs font-bold text-muted-foreground">
                      +{formatRs(e.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Sticky footer */}
        <div className="mt-auto sticky bottom-0 bg-white border-t border-border px-4 sm:px-5 py-3.5 flex items-center gap-3">
          {/* Qty stepper */}
          <div className="flex items-center gap-1 bg-cream rounded-full border border-border p-1">
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="w-8 h-8 rounded-full hover:bg-ink hover:text-white flex items-center justify-center transition"
              aria-label="Decrease quantity"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-7 text-center font-bold">{qty}</span>
            <button
              onClick={() => setQty((q) => Math.min(20, q + 1))}
              className="w-8 h-8 rounded-full hover:bg-ink hover:text-white flex items-center justify-center transition"
              aria-label="Increase quantity"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleAdd}
            className={`flex-1 flex items-center justify-center gap-2 rounded-full font-bold py-3 transition shadow-pop ${
              added
                ? "bg-wa text-white"
                : "bg-yellow hover:bg-yellow-dark text-ink"
            }`}
          >
            {added ? (
              <>
                <Check className="h-4.5 w-4.5" /> Added to bag
              </>
            ) : (
              <>
                <ShoppingBag className="h-4.5 w-4.5" />
                Add to bag · {formatRs(lineTotal)}
              </>
            )}
          </motion.button>

          {/* Favourite toggle */}
          <button
            onClick={() => useFavorites.getState().toggle(item.slug)}
            className="shrink-0 w-11 h-11 rounded-full bg-cream border border-border hover:border-tomato/40 flex items-center justify-center transition"
            aria-label={isFav ? "Remove from favourites" : "Add to favourites"}
            aria-pressed={isFav}
          >
            <Heart
              className={`h-5 w-5 transition ${
                isFav
                  ? "fill-tomato text-tomato scale-110"
                  : "text-muted-foreground"
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
